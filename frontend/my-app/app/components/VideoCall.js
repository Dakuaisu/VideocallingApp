"use client";
import { useState, useRef, useEffect } from "react";
import { io } from "socket.io-client";
import CallControls from "./call/CallControls";
import CallTopBar from "./call/CallTopBar";
import IncomingCall from "./call/IncomingCall";
import JoinScreen from "./call/JoinScreen";
import LobbyPanel from "./call/LobbyPanel";
import RemoteGrid from "./call/RemoteGrid";
import SelfView from "./call/SelfView";
import useIdle from "./call/useIdle";

const VideoCall = () => {
  const [roomId, setRoomId] = useState("");
  const [joined, setJoined] = useState(false);
  const [inCall, setInCall] = useState(false);
  const [incomingCall, setIncomingCall] = useState(null);
  const [isRinging, setIsRinging] = useState(false);
  const roomIdRef = useRef(""); // The joined room. Socket handlers are created once, so they can't use roomId.
  const [participants, setParticipants] = useState(new Map());
  const [notice, setNotice] = useState(""); // How the last call ended
  const [isServerDown, setIsServerDown] = useState(false);
  const [wasDropped, setWasDropped] = useState(false);
  
  
  const localStreamRef = useRef(null);
  const remoteStreamsRef = useRef(new Map()); // Store remote streams for each peer
  const peerConnectionsRef = useRef(new Map()); // Store RTCPeerConnection instances
  const socketRef = useRef(null);
  const iceCandidateQueue = useRef([]);
  const cameraRequestRef = useRef(null);
  const [cameraStatus, setCameraStatus] = useState("off"); // "off", "starting", "on" or the name of the error
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isSharing, setIsSharing] = useState(false);
  const screenStreamRef = useRef(null);
  const statusRef = useRef(null);
  const statusChannelsRef = useRef(new Map());

  const configuration = {
    iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
  };
  
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Initialize socket connection
      socketRef.current = io(process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000");

      socketRef.current.on("connect", () => setIsServerDown(false));
      socketRef.current.on("connect_error", () => setIsServerDown(true));

      // The server forgets who was in a room when they disconnect, so reconnecting alone doesn't bring them back.
      socketRef.current.on("disconnect", () => setWasDropped(roomIdRef.current !== ""));

      // Listen for incoming calls
      socketRef.current.on("incoming_call", (data) => {
        const { offer, callerId } = data;
        setNotice("");
        setIncomingCall({ offer, callerId });
        // Only people already in a room hear about new arrivals, so this is how a new arrival learns who is there.
        setParticipants((prev) => new Map(prev).set(callerId, { ...prev.get(callerId), socketId: callerId }));
      });
  

      // Listen for call acceptance
      socketRef.current.on("call_accepted", async (data) => {
        const { answer, calleeId } = data;
        console.log("Caller received answer from callee:", answer);
      
        const peerConnection = peerConnectionsRef.current.get(calleeId);
        if (peerConnection) {
          console.log("Setting remote description with callee's answer...");
          await peerConnection.setRemoteDescription(new RTCSessionDescription(answer))
            .then(() => console.log("Remote description set successfully."))
            .catch((error) => console.error("Error setting remote description:", error));
      

          setIsRinging(false); // Stop the ringing state
          setInCall(true); // Update the call state
        } else {
          console.error("No peer connection found for callee:", calleeId);
        }
      });

      // Listen for ICE candidates
      socketRef.current.on("ice-candidate", (data) => {
        const { candidate, sdpMid, sdpMLineIndex, senderId } = data;
        const peerConnection = peerConnectionsRef.current.get(senderId);
        if (peerConnection) {
          console.log("Received ICE candidate:", candidate);
          addCandidate(peerConnection, { candidate, sdpMid, sdpMLineIndex });
        }
      });
      
      // Listen for a call being rejected, or cancelled by the caller
      socketRef.current.on("call_rejected", ({ socketId }) => {
        setIncomingCall((call) => (call?.callerId === socketId ? null : call));
        if (peerConnectionsRef.current.get(socketId)?.signalingState === "have-local-offer") setNotice("Guest declined");
        dropUnanswered(socketId);
      });

      // Listen for hangup
      socketRef.current.on("hangup", () => {
        console.log("Received hangup event.");
        endCall();
      });

      // Listen for user joining
      socketRef.current.on("user_joined", (data) => {
        const { socketId } = data;
        setNotice("");
        setParticipants((prev) => new Map(prev.set(socketId, { socketId })));
      
        // Send an offer to the new participant
        if (localStreamRef.current?.srcObject) {
          if (peerConnectionsRef.current.size === 0) {
            setIsRinging(true);
            setInCall(true);
          }
          createOffer(socketId)
            .then((offer) => {
              socketRef.current.emit("start_call", { roomId: roomIdRef.current, offer, targetId: socketId });
            })
            .catch((error) => {
              console.error("Error creating or sending offer:", error);
            });
        }
      });

      // Listen for user leaving
      socketRef.current.on("user_left", (data) => {
        const { socketId } = data;
        setParticipants((prev) => {
          const newMap = new Map(prev);
          newMap.delete(socketId);
          return newMap;
        });
      
        // Clean up peer connection and remote stream
        const peerConnection = peerConnectionsRef.current.get(socketId);
        if (peerConnection) {
          peerConnection.close();
          peerConnectionsRef.current.delete(socketId);
          setNotice("Guest left");
        }
        remoteStreamsRef.current.delete(socketId);
        setIncomingCall((call) => (call?.callerId === socketId ? null : call));
        dropUnanswered(socketId);
      });        


      // Cleanup on unmount
      return () => {
        if (socketRef.current) {
          socketRef.current.disconnect();
        }
        peerConnectionsRef.current.forEach((pc) => pc.close());
        screenStreamRef.current?.getTracks().forEach((track) => track.stop());
      };
    }
  }, []);

  // A switched-off camera arrives as black frames and a shared screen looks like any other video,
  // so each side tells the other what it is sending.
  const openStatusChannel = (peerConnection, peerId) => {
    const channel = peerConnection.createDataChannel("status", { negotiated: true, id: 0 });
    channel.onopen = () => channel.send(JSON.stringify(statusRef.current));
    channel.onmessage = ({ data }) => {
      const { video, audio, screen } = JSON.parse(data);
      setParticipants((prev) =>
        prev.has(peerId) ? new Map(prev).set(peerId, { ...prev.get(peerId), video, audio, screen }) : prev
      );
    };
    statusChannelsRef.current.set(peerId, channel);
  };

  useEffect(() => {
    statusRef.current = { video: isVideoOn, audio: isAudioOn, screen: isSharing };
    statusChannelsRef.current.forEach((channel) => {
      if (channel.readyState === "open") channel.send(JSON.stringify(statusRef.current));
    });
  }, [isVideoOn, isAudioOn, isSharing]);


  const addCandidate = (peerConnection, candidate) =>
    peerConnection
      .addIceCandidate(new RTCIceCandidate(candidate))
      .catch((error) => console.error("Error adding ICE candidate:", error));

  // Hanging up turns the camera off, so the next call has to turn it on again.
  const startCamera = async () => {
    if (localStreamRef.current?.srcObject) return true;
    setCameraStatus("starting");
    try {
      // Joining and answering can both get here while the browser is still asking for permission.
      cameraRequestRef.current ??= navigator.mediaDevices.getUserMedia({
        audio: true,
        video: { width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      const stream = await cameraRequestRef.current;
      if (!localStreamRef.current) {
        stream.getTracks().forEach((track) => track.stop()); // They left before the camera started
        return false;
      }
      localStreamRef.current.srcObject = stream; // Assign the stream to the video element
      setIsVideoOn(true);
      setIsAudioOn(true);
      setCameraStatus("on");
      return true;
    } catch (error) {
      console.error("Error accessing media devices:", error);
      setCameraStatus(error.name);
      return false;
    } finally {
      cameraRequestRef.current = null;
    }
  };

  const joinRoom = async () => {
    const id = roomId.trim().toLowerCase();
    if (!id) return;
    roomIdRef.current = id;
    socketRef.current.emit("join_room", { roomId: roomIdRef.current });
    setJoined(true);
  
    await startCamera();
  };

  const startCall = async () => {
    if (!(await startCamera())) return;

    setNotice("");
    setIsRinging(true);
    setInCall(true);
  
    // Send an offer to every participant in the room
    for (const participant of participants.values()) {
      if (participant.socketId !== socketRef.current.id) {
        try {
          const offer = await createOffer(participant.socketId); // Await the offer
          socketRef.current.emit("start_call", { roomId: roomIdRef.current, offer, targetId: participant.socketId });
        } catch (error) {
          console.error("Error creating or sending offer:", error);
        }
      }
    }
  };
  
  const createOffer = async (targetId) => {
    const peerConnection = new RTCPeerConnection(configuration);
    peerConnectionsRef.current.set(targetId, peerConnection);
    openStatusChannel(peerConnection, targetId);
  
    // Add local tracks
    const localStream = localStreamRef.current.srcObject;
    if (localStream) {
      localStream.getTracks().forEach((track) => {
        peerConnection.addTrack(track, localStream);
      });
    }
  
    // Handle remote tracks
    peerConnection.ontrack = (event) => {
      const remoteStream = new MediaStream();
      event.streams[0].getTracks().forEach((track) => {
        remoteStream.addTrack(track);
      });
      remoteStreamsRef.current.set(targetId, remoteStream);
      setParticipants((prev) =>
        new Map(prev.set(targetId, { socketId: targetId, stream: remoteStream }))
      );
    };
  
    // Handle ICE candidates
    peerConnection.onicecandidate = (event) => {
      if (event.candidate) {
        console.log("Sending ICE candidate to:", targetId);
        socketRef.current.emit("ice-candidate", {
          roomId: roomIdRef.current,
          candidate: event.candidate,
          targetId,
        });
      }
    };
  
    // Create and return offer
    try {
      const offer = await peerConnection.createOffer();
      await peerConnection.setLocalDescription(offer);
      return offer;
    } catch (error) {
      console.error("Error creating offer:", error);
      throw error; // Re-throw the error to handle it in the caller
    }
  };

  const acceptCall = async () => {
    const { offer, callerId } = incomingCall;
  
    if (!(await startCamera())) return;
  
    const peerConnection = new RTCPeerConnection(configuration);
    peerConnectionsRef.current.set(callerId, peerConnection);
    openStatusChannel(peerConnection, callerId);
  
    // Add local tracks
    const localStream = localStreamRef.current.srcObject;
    if (localStream) {
      localStream.getTracks().forEach((track) => {
        peerConnection.addTrack(track, localStream);
      });
    }
  
    // Handle remote tracks
    peerConnection.ontrack = (event) => {
      const remoteStream = new MediaStream();
      event.streams[0].getTracks().forEach((track) => {
        remoteStream.addTrack(track);
      });
      remoteStreamsRef.current.set(callerId, remoteStream);
      setParticipants((prev) =>
        new Map(prev.set(callerId, { socketId: callerId, stream: remoteStream }))
      );
    };
  
    // Set remote description and create answer
    await peerConnection.setRemoteDescription(new RTCSessionDescription(offer));
    const answer = await peerConnection.createAnswer();
    await peerConnection.setLocalDescription(answer);
  
    // Send answer to the caller
    socketRef.current.emit("accept_call", { roomId: roomIdRef.current, answer, callerId }, (earlyCandidates) => {
      // Sent by the caller before there was a connection here to add them to.
      earlyCandidates.forEach((candidate) => addCandidate(peerConnection, candidate));
    });
  
    // Handle ICE candidates
    peerConnection.onicecandidate = (event) => {
      if (event.candidate) {
        console.log("Sending ICE candidate to:", callerId);
        socketRef.current.emit("ice-candidate", {
          roomId: roomIdRef.current,
          candidate: event.candidate,
          targetId: callerId,
        });
      }
    };
  
    // Update UI state
    setIsRinging(false);
    setIncomingCall(null);
    setInCall(true);
  };

  const endCall = () => {
    peerConnectionsRef.current.forEach((pc) => pc.close());
    peerConnectionsRef.current.clear();
    remoteStreamsRef.current.clear();
    // Everyone is still in the room, just without video.
    setParticipants((prev) => new Map([...prev.keys()].map((socketId) => [socketId, { socketId }])));

    if (localStreamRef.current?.srcObject) {
      localStreamRef.current.srcObject.getTracks().forEach((track) => track.stop());
      localStreamRef.current.srcObject = null;
    }
    stopSharing();

    setCameraStatus("off");
    setIsRinging(false);
    setInCall(false);
    setIncomingCall(null);
    setNotice("Call ended");
  };

  const handleHangup = () => {
    endCall();
    socketRef.current.emit("hangup", { roomId: roomIdRef.current });
  };

  // Give up on calls nobody has answered: the one to socketId, or all of them. Connected calls stay open.
  const dropUnanswered = (socketId) => {
    peerConnectionsRef.current.forEach((pc, id) => {
      if (pc.signalingState !== "stable" && (!socketId || id === socketId)) {
        pc.close();
        peerConnectionsRef.current.delete(id);
      }
    });
    if (peerConnectionsRef.current.size > 0) return;

    stopSharing();
    setIsRinging(false);
    setInCall(false);
  };

  const handleCallRejected = () => {
    console.log("Call rejected.");
    dropUnanswered();
    setIncomingCall(null);
    
  
    socketRef.current.emit("reject_call", { roomId: roomIdRef.current });
  };

  const leaveRoom = () => {
    if (socketRef.current) {
      socketRef.current.emit("leave_room", { roomId: roomIdRef.current });
    }
  
    // Close all peer connections
    peerConnectionsRef.current.forEach((pc) => pc.close());
    peerConnectionsRef.current.clear();
  
    // Stop local media tracks
    if (localStreamRef.current?.srcObject) {
      localStreamRef.current.srcObject.getTracks().forEach((track) => track.stop());
      localStreamRef.current.srcObject = null;
    }
  
    stopSharing();
  
    // Clear remote streams
    remoteStreamsRef.current.clear();
    setParticipants(new Map());
  
    // Reset states
    roomIdRef.current = "";
    setJoined(false);
    setInCall(false);
    setIsRinging(false);
    setIncomingCall(null);
    setCameraStatus("off");
    setNotice("");
    setWasDropped(false);
  
    console.log("Left the room:", roomId);
  };

  const rejoinRoom = () => {
    leaveRoom();
    joinRoom();
  };

  const toggleVideo = () => {
    const videoTrack = localStreamRef.current.srcObject.getVideoTracks()[0];
    if (videoTrack) {
      videoTrack.enabled = !videoTrack.enabled;
      setIsVideoOn(videoTrack.enabled);
    }
  };
  
  const toggleAudio = () => {
    const audioTrack = localStreamRef.current.srcObject.getAudioTracks()[0];
    if (audioTrack) {
      audioTrack.enabled = !audioTrack.enabled;
      setIsAudioOn(audioTrack.enabled);
    }
  };

  const sendVideo = (track) => {
    peerConnectionsRef.current.forEach((pc) => {
      const sender = pc.getSenders().find((s) => s.track?.kind === "video");
      if (sender) {
        sender.replaceTrack(track);
      }
    });
  };

  const stopSharing = () => {
    screenStreamRef.current?.getTracks().forEach((track) => track.stop());
    screenStreamRef.current = null;
    setIsSharing(false);

    const cameraTrack = localStreamRef.current?.srcObject?.getVideoTracks()[0];
    if (cameraTrack) sendVideo(cameraTrack);
  };

  const shareScreen = async () => {
    try {
      const screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true,
      });
      screenStreamRef.current = screenStream;
      // The call can end while the browser's screen picker is open.
      if (peerConnectionsRef.current.size === 0) return stopSharing();

      const screenTrack = screenStream.getVideoTracks()[0];
      sendVideo(screenTrack);
      setIsSharing(true);
  
      // Handle when screen sharing is stopped
      screenTrack.onended = stopSharing;
    } catch (error) {
      console.error("Error sharing screen:", error);
    }
  };

  const others = [...participants.values()];
  const onScreen = others.filter(({ stream }) => stream);
  const isConnected = inCall && !isRinging && onScreen.length > 0;
  const isCameraOn = cameraStatus === "on";
  const isIdle = useIdle(isConnected);

  if (!joined) {
    return (
      <JoinScreen roomId={roomId} onRoomIdChange={setRoomId} onJoin={joinRoom} isServerDown={isServerDown} />
    );
  }

  return (
    <main className="animate-stage fixed inset-0 overflow-hidden bg-black text-white select-none">
      <div inert={incomingCall !== null} className={isIdle ? "cursor-none" : ""}>
        {isConnected && <RemoteGrid people={onScreen} />}
        <SelfView
          videoRef={localStreamRef}
          isCornered={isConnected}
          hasPicture={isCameraOn && isVideoOn}
          isMuted={!isAudioOn}
        />
        <CallTopBar
          roomId={roomIdRef.current}
          people={onScreen}
          isConnected={isConnected}
          isHidden={isIdle}
          isSharing={isSharing}
          onLeave={leaveRoom}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-4 px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          {(!isConnected || wasDropped) && !incomingCall && (
            <LobbyPanel
              roomId={roomIdRef.current}
              others={others}
              notice={notice}
              cameraStatus={cameraStatus}
              isRinging={isRinging}
              isServerDown={isServerDown}
              wasDropped={wasDropped}
              onRetryCamera={startCamera}
              onRejoin={rejoinRoom}
              onStartCall={startCall}
            />
          )}
          {isCameraOn && (
            <CallControls
              inCall={inCall}
              isRinging={isRinging}
              isConnected={isConnected}
              isHidden={isIdle}
              isVideoOn={isVideoOn}
              isAudioOn={isAudioOn}
              isSharing={isSharing}
              onToggleVideo={toggleVideo}
              onToggleAudio={toggleAudio}
              onToggleShare={isSharing ? stopSharing : shareScreen}
              onEnd={isRinging ? handleCallRejected : handleHangup}
            />
          )}
        </div>
      </div>
      {incomingCall && (
        <IncomingCall cameraStatus={cameraStatus} onAccept={acceptCall} onDecline={handleCallRejected} />
      )}
    </main>
  );
};

export default VideoCall;