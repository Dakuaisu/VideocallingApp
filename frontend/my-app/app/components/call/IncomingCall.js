import { useEffect, useRef, useState } from "react";
import { CameraIcon, CloseIcon } from "../icons";
import Avatar from "./Avatar";
import describeCameraProblem from "./describeCameraProblem";
import RoundButton from "./RoundButton";

const Answer = ({ label, ...props }) => (
  <div className="flex flex-col items-center gap-3">
    <RoundButton label={label} className="size-[4.75rem]" {...props} />
    <span aria-hidden="true" className="text-note text-white/85">
      {label}
    </span>
  </div>
);

const IncomingCall = ({ cameraStatus, onAccept, onDecline }) => {
  const dialogRef = useRef(null);
  const [isAnswering, setIsAnswering] = useState(false);
  const cameraProblem = describeCameraProblem(cameraStatus);

  useEffect(() => dialogRef.current.focus(), []);

  const accept = async () => {
    setIsAnswering(true);
    await onAccept();
    setIsAnswering(false);
  };

  return (
    <div
      ref={dialogRef}
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="caller"
      aria-describedby="caller-note"
      tabIndex={-1}
      className="animate-fade absolute inset-0 z-30 flex flex-col items-center justify-between bg-black/50 px-6 pt-[18dvh] pb-[14dvh] text-center backdrop-blur-3xl outline-none"
    >
      <div className="animate-pop">
        <div className="relative mx-auto w-28">
          <span className="animate-ring absolute inset-0 rounded-full bg-white/30" />
          <span className="animate-ring absolute inset-0 rounded-full bg-white/30 [animation-delay:1.2s]" />
          <Avatar className="relative" />
        </div>
        <h1 id="caller" className="mt-8 text-title">
          Guest
        </h1>
        <p id="caller-note" className="mx-auto mt-1.5 max-w-[22rem] text-intro text-white/70">
          {cameraProblem ? `${cameraProblem.title}. ${cameraProblem.body}` : "Incoming video call"}
        </p>
      </div>
      <div className="animate-pop flex gap-24 [animation-delay:80ms]">
        <Answer label="Decline" tone="end" onClick={onDecline}>
          <CloseIcon className="size-8" />
        </Answer>
        <Answer label="Accept" tone="answer" onClick={accept} disabled={isAnswering}>
          <CameraIcon className="size-9" />
        </Answer>
      </div>
    </div>
  );
};

export default IncomingCall;
