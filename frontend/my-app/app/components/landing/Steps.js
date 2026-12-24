import Image from "next/image";
import herTile from "./photos/her-tile.jpg";
import Avatar from "../call/Avatar";
import { ArrowRightIcon, CameraIcon, CloseIcon } from "../icons";

const Step = ({ number, title, className = "", noteClassName = "text-ink-soft", children, art, backdrop }) => (
  <li className={`reveal relative isolate flex flex-col overflow-hidden rounded-card p-7 md:p-10 ${className}`}>
    {backdrop}
    <div>
      <p className={`text-note font-semibold ${noteClassName}`}>Step {number}</p>
      <h3 className="mt-1.5 text-subtitle">{title}</h3>
      <p className={`mt-2 max-w-[25rem] text-body ${noteClassName}`}>{children}</p>
    </div>
    <div aria-hidden="true" className="flex flex-1 flex-col justify-end">
      {art}
    </div>
  </li>
);

const FieldArt = () => (
  <div className="mt-12 flex h-20 items-center justify-between rounded-[1.25rem] border border-action bg-white pr-4 pl-5 shadow-[0_0_0_5px_rgb(0_113_227/0.16),0_1.5rem_3rem_-1rem_rgb(0_60_140/0.3)] md:h-24 md:pr-5 md:pl-7">
    <div>
      <p className="text-[0.8125rem] text-ink-soft">Room ID</p>
      <p className="flex items-center text-[1.375rem] tracking-[-0.015em] md:text-[1.75rem]">
        sunday-lunch-42
        <span className="ml-0.5 h-[1.1em] w-0.5 bg-action" />
      </p>
    </div>
    <span className="grid size-12 place-items-center rounded-full bg-action text-white md:size-14">
      <ArrowRightIcon className="size-7" />
    </span>
  </div>
);

const bubble = "w-fit max-w-[17rem] rounded-[1.375rem] px-4 py-2.5 text-body leading-[1.3]";

const MessageArt = () => (
  <div className="mt-12 flex flex-col gap-1.5">
    <p className={`${bubble} bg-[#e9e9eb]`}>How do you do the sauce again?</p>
    <p className={`${bubble} self-end bg-[#0a7cff] text-white`}>I’ll show you. Room’s <span className="whitespace-nowrap">sunday-lunch-42</span></p>
    <p className={`${bubble} bg-[#e9e9eb]`}>Two minutes!</p>
  </div>
);

const AnswerArt = () => (
  <div className="mt-12 flex flex-col items-center md:absolute md:inset-y-0 md:right-[8%] md:mt-0 md:justify-center">
    <Avatar className="w-20 shrink-0" />
    <p className="mt-4 text-subtitle">Guest</p>
    <p className="mt-0.5 text-body text-white/75">Incoming video call</p>
    <div className="mt-9 flex gap-16 text-note text-white/85">
      <div className="flex flex-col items-center gap-2.5">
        <span className="grid size-16 place-items-center rounded-full bg-end">
          <CloseIcon className="size-7" />
        </span>
        Decline
      </div>
      <div className="flex flex-col items-center gap-2.5">
        <span className="grid size-16 place-items-center rounded-full bg-call">
          <CameraIcon className="size-8" />
        </span>
        Accept
      </div>
    </div>
  </div>
);

const Steps = () => (
  <section id="steps" className="bg-mist">
    <div className="mx-auto max-w-[70rem] px-6 py-24 md:py-36">
      <h2 className="text-headline">Three steps to hello.</h2>
      <ol className="mt-12 grid gap-5 md:mt-16 md:grid-cols-12">
        <Step number="1" title="Name a room." className="bg-white md:col-span-7" art={<FieldArt />}>
          Any word or phrase works. Pick one that’s hard to guess, because anyone who knows it can join.
        </Step>
        <Step number="2" title="Pass it on." className="bg-white md:col-span-5" art={<MessageArt />}>
          Send the room ID to someone, any way you like.
        </Step>
        <Step
          number="3"
          title="Pick up."
          className="bg-[#1b2a36] text-white md:col-span-12 md:min-h-[27rem]"
          noteClassName="text-white/75"
          art={<AnswerArt />}
          backdrop={
            <Image
              src={herTile}
              alt=""
              fill
              sizes="40vw"
              className="-z-10 scale-125 object-cover object-top blur-2xl brightness-[0.62] saturate-[1.35]"
            />
          }
        >
          It rings as soon as you’re both in the room. Accept, and there they are.
        </Step>
      </ol>
    </div>
  </section>
);

export default Steps;
