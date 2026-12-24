import { useEffect } from "react";
import { MicOffIcon } from "../icons";
import Avatar from "./Avatar";

const SelfView = ({ videoRef, isCornered, hasPicture, isMuted }) => {
  // The browser's Back button removes this screen without leaving the room first.
  useEffect(() => {
    const video = videoRef.current;
    return () => video.srcObject?.getTracks().forEach((track) => track.stop());
  }, [videoRef]);

  return (
    <div className="self-view z-10" data-corner={isCornered}>
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        aria-label="Your camera"
        className={`size-full -scale-x-100 object-cover transition-opacity duration-300 ${hasPicture ? "" : "opacity-0"}`}
      />
      {!hasPicture && (
        <div className="absolute inset-0 grid place-items-center">
          <Avatar className={`self-view-avatar w-28 ${isCornered ? "" : "-translate-y-24"}`} />
        </div>
      )}
      {isMuted && isCornered && (
        <span className="self-view-badge grid aspect-square place-items-center rounded-full bg-black/60">
          <MicOffIcon className="size-[60%]" />
        </span>
      )}
    </div>
  );
};

export default SelfView;
