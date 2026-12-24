import { useEffect, useRef, useState } from "react";
import { MicOffIcon } from "../icons";
import Avatar from "./Avatar";

const RemoteTile = ({ name, stream, video = true, audio = true, screen = false, isAlone }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const hasPicture = isPlaying && (video || screen);

  useEffect(() => {
    videoRef.current.srcObject = stream;
  }, [stream]);

  return (
    <figure
      className={`relative min-h-0 overflow-hidden bg-radial-[120%_90%_at_50%_20%] from-[#3a3a3e] to-[#161618] ${
        isAlone ? "" : "rounded-card"
      }`}
    >
      <video
        ref={videoRef}
        autoPlay
        playsInline
        aria-label={`${name}’s ${screen ? "screen" : "camera"}`}
        onPlaying={() => setIsPlaying(true)}
        className={`absolute inset-0 size-full transition-opacity duration-500 ${
          screen ? "bg-black object-contain" : "object-cover"
        } ${hasPicture ? "" : "opacity-0"}`}
      />
      {!hasPicture && (
        <div className="absolute inset-0 grid place-content-center justify-items-center gap-4">
          <Avatar className="w-28" />
          <p className="text-body text-white/70">{isPlaying ? "Camera off" : "Connecting…"}</p>
        </div>
      )}
      {!isAlone && (
        <figcaption className="glass absolute bottom-3 left-3 flex h-8 items-center gap-1.5 rounded-full px-3 text-[0.8125rem] font-medium">
          {!audio && <MicOffIcon className="size-4" />}
          {name}
        </figcaption>
      )}
    </figure>
  );
};

export default RemoteTile;
