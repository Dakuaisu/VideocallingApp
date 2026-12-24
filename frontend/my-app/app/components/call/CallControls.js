import { CameraIcon, CameraOffIcon, CloseIcon, MicIcon, MicOffIcon, ScreenIcon } from "../icons";
import RoundButton from "./RoundButton";

const CallControls = ({
  inCall,
  isRinging,
  isConnected,
  isHidden,
  isVideoOn,
  isAudioOn,
  isSharing,
  onToggleVideo,
  onToggleAudio,
  onToggleShare,
  onEnd,
}) => {
  const canShare = isConnected && Boolean(navigator.mediaDevices?.getDisplayMedia);

  return (
    <div
      role="group"
      aria-label="Call controls"
      className={`glass flex gap-2.5 rounded-full p-2.5 transition duration-300 ${
        isHidden ? "translate-y-3 opacity-0" : "pointer-events-auto"
      }`}
    >
      <RoundButton
        label={isAudioOn ? "Mute" : "Unmute"}
        tone={isAudioOn ? "plain" : "active"}
        className="tip size-14"
        onClick={onToggleAudio}
      >
        {isAudioOn ? <MicIcon /> : <MicOffIcon />}
      </RoundButton>
      <RoundButton
        label={isVideoOn ? "Turn camera off" : "Turn camera on"}
        tone={isVideoOn ? "plain" : "active"}
        className="tip size-14"
        onClick={onToggleVideo}
      >
        {isVideoOn ? <CameraIcon /> : <CameraOffIcon />}
      </RoundButton>
      {canShare && (
        <RoundButton
          label={isSharing ? "Stop sharing" : "Share screen"}
          tone={isSharing ? "active" : "plain"}
          className="tip size-14"
          onClick={onToggleShare}
        >
          <ScreenIcon />
        </RoundButton>
      )}
      {inCall && (
        <RoundButton
          label={isRinging ? "Cancel call" : "End call"}
          tone="end"
          className="tip size-14"
          onClick={onEnd}
        >
          <CloseIcon />
        </RoundButton>
      )}
    </div>
  );
};

export default CallControls;
