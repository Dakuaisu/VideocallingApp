import Image from "next/image";
import appIcon from "../../icon.svg";
import Wordmark from "../Wordmark";
import { ArrowRightIcon } from "../icons";

const RINGS = [150, 235, 335, 450, 580];

const JoinScreen = ({ roomId, onRoomIdChange, onJoin, isServerDown }) => {
  const join = (event) => {
    event.preventDefault();
    onJoin();
  };

  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-mist">
      <header className="relative z-10 mx-auto flex h-13 w-full max-w-[64rem] items-center px-6">
        <Wordmark />
      </header>
      <main className="flex flex-1 flex-col items-center justify-center px-6 pt-6 pb-28 text-center">
        <div className="relative size-24">
          <svg
            viewBox="-600 -600 1200 1200"
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 w-[75rem] -translate-1/2 [mask-image:radial-gradient(closest-side,#000_18%,transparent)]"
          >
            <g fill="#fff" fillOpacity="0.5" stroke="#1d1d1f" strokeOpacity="0.1">
              {RINGS.toReversed().map((radius) => (
                <circle key={radius} r={radius} />
              ))}
            </g>
          </svg>
          <Image
            src={appIcon}
            alt=""
            priority
            className="animate-pop relative size-24 drop-shadow-[0_14px_24px_rgb(0_80_170/0.32)]"
          />
        </div>
        <div className="animate-rise relative w-full max-w-[27.5rem] [animation-delay:80ms]">
          <h1 className="mt-9 text-title">Join a room</h1>
          <p className="mt-2.5 text-body text-ink-soft">Enter the same room ID as the person you’re calling.</p>
          <form onSubmit={join} className="relative mt-9">
            <input
              id="room-id"
              value={roomId}
              onChange={(event) => onRoomIdChange(event.target.value)}
              placeholder=" "
              autoFocus
              autoCapitalize="none"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="go"
              aria-describedby="room-note"
              className="peer h-15 w-full rounded-field border border-line-strong bg-white/80 pt-5 pr-16 pl-4 text-body text-ink outline-none transition-[border-color,box-shadow] duration-200 focus:border-action focus:shadow-[0_0_0_4px_rgb(0_113_227/0.2)]"
            />
            <label
              htmlFor="room-id"
              className="pointer-events-none absolute top-2.5 left-4.25 origin-left scale-[0.72] text-body text-ink-soft transition-transform duration-200 ease-settle peer-placeholder-shown:peer-not-focus:translate-y-2 peer-placeholder-shown:peer-not-focus:scale-100"
            >
              Room ID
            </label>
            <button
              type="submit"
              aria-label="Join room"
              disabled={!roomId.trim() || isServerDown}
              className="pill absolute top-3 right-3 size-9 bg-action text-white hover:bg-action-hover disabled:bg-transparent disabled:text-line-strong disabled:shadow-[inset_0_0_0_1.5px_var(--color-line-strong)]"
            >
              <ArrowRightIcon className="size-5" />
            </button>
          </form>
          <p
            id="room-note"
            role={isServerDown ? "alert" : undefined}
            className={`mx-auto mt-5 max-w-[24rem] text-[0.8125rem] leading-normal ${isServerDown ? "text-alert" : "text-ink-soft"}`}
          >
            {isServerDown
              ? "Can’t reach the call server. Trying again…"
              : "Starting a new room? Make up any ID. Anyone who knows it can join, so pick one that’s hard to guess."}
          </p>
        </div>
      </main>
    </div>
  );
};

export default JoinScreen;
