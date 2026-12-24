import { ChevronIcon, MicOffIcon, ScreenIcon } from "../icons";
import CallTimer from "./CallTimer";

const CallTopBar = ({ roomId, people, isConnected, isHidden, isSharing, onLeave }) => {
  const onlyGuest = isConnected && people.length === 1 ? people[0] : null;

  return (
    <header
      className={`absolute inset-x-0 top-0 z-20 grid grid-cols-[1fr_minmax(0,auto)_1fr] items-center gap-3 px-4 pt-[max(1rem,env(safe-area-inset-top))] text-note font-medium transition-opacity duration-300 lg:px-6 lg:pt-6 ${
        isHidden ? "pointer-events-none opacity-0" : ""
      }`}
    >
      <button
        type="button"
        aria-label="Leave room"
        onClick={onLeave}
        className="glass pill h-11 justify-self-start pr-4 pl-2.5 hover:bg-white/20"
      >
        <ChevronIcon className="mr-0.5 size-[1.125rem] rotate-180" />
        Leave
      </button>
      <p className="glass flex h-11 min-w-0 items-center gap-2 rounded-full px-4">
        {isSharing && <ScreenIcon className="size-5 shrink-0" />}
        {!isSharing && onlyGuest?.audio === false && <MicOffIcon className="size-[1.125rem] shrink-0" />}
        <span className="truncate select-text">
          {isSharing ? "Sharing your screen" : onlyGuest ? "Guest" : roomId}
        </span>
        {isConnected && <CallTimer />}
      </p>
    </header>
  );
};

export default CallTopBar;
