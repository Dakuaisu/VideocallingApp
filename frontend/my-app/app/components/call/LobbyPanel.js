import Avatar from "./Avatar";
import CopyRoomButton from "./CopyRoomButton";
import describeCameraProblem from "./describeCameraProblem";

const button = "pill mt-5 h-12 w-full text-body font-semibold";
const plainButton = `${button} bg-white text-black hover:bg-white/85`;
const callButton = `${button} bg-call text-black hover:bg-[#47db6b]`;

const LobbyPanel = ({
  roomId,
  others,
  notice,
  cameraStatus,
  isRinging,
  isServerDown,
  wasDropped,
  onRetryCamera,
  onRejoin,
  onStartCall,
}) => {
  const who = others.length > 1 ? `${others.length} people` : "Guest";
  const cameraProblem = describeCameraProblem(cameraStatus);

  const describe = () => {
    if (wasDropped) {
      return {
        title: "You lost the connection to this room",
        body: "Rejoin to keep calling.",
        action: (
          <button type="button" onClick={onRejoin} className={plainButton}>
            Rejoin
          </button>
        ),
      };
    }
    if (isServerDown) return { title: "Can’t reach the call server", body: "Trying again…" };
    if (cameraProblem) {
      return {
        ...cameraProblem,
        action: (
          <button type="button" onClick={onRetryCamera} className={plainButton}>
            Try again
          </button>
        ),
      };
    }
    if (cameraStatus === "starting") {
      return { title: "Starting your camera", body: "If your browser asks, allow the camera and microphone." };
    }
    if (isRinging) return { title: `Calling ${who}`, body: "Waiting for them to accept." };
    if (others.length > 0) {
      return {
        title: notice || (others.length > 1 ? `${who} are here` : "Guest is here"),
        body: "Call when you’re ready.",
        action: (
          <button type="button" onClick={onStartCall} className={callButton}>
            Start call
          </button>
        ),
      };
    }
    return {
      title: notice || "Ready when they are",
      body:
        cameraStatus === "on"
          ? "Share the room ID. The call starts when someone joins."
          : "Share the room ID so someone can join you.",
      action: <CopyRoomButton roomId={roomId} className={plainButton} />,
    };
  };

  const { title, body, action } = describe();

  return (
    <section className="glass animate-pop pointer-events-auto w-full max-w-[23.5rem] rounded-panel p-6 text-center">
      {isRinging && (
        <div className="relative mx-auto mt-4 mb-8 w-16">
          <span className="animate-ring absolute inset-0 rounded-full bg-white/40" />
          <span className="animate-ring absolute inset-0 rounded-full bg-white/40 [animation-delay:1.2s]" />
          <Avatar className="relative" />
        </div>
      )}
      <div role="status">
        <h1 className="text-[1.375rem] leading-tight font-semibold tracking-[-0.012em]">{title}</h1>
        <p className="mt-1.5 text-note text-white/70">{body}</p>
      </div>
      {action}
    </section>
  );
};

export default LobbyPanel;
