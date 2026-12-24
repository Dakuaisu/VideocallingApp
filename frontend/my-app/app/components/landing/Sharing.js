import Image from "next/image";
import herTile from "./photos/her-tile.jpg";
import pasta from "./photos/pasta.jpg";
import { BrowserBar, MiniControls, MiniPill } from "./Devices";

const INGREDIENTS = [
  "400 g spaghetti",
  "800 g ripe tomatoes",
  "3 cloves of garlic, sliced",
  "A big handful of basil",
  "Parmesan, plenty",
];

const Recipe = () => (
  <div className="flex flex-1 bg-white">
    <div className="flex flex-1 flex-col justify-center pr-[2em] pl-[3em] sm:pr-[3em] sm:pl-[5em]">
      <p className="text-[1.15em] text-ink-soft">Serves four · 35 minutes</p>
      <p className="mt-[0.2em] font-serif text-[3.2em] leading-[1.05] sm:text-[4em] tracking-[-0.025em]">
        Spaghetti al pomodoro
      </p>
      <ul className="mt-[1.6em] text-[1.3em] leading-[2]">
        {INGREDIENTS.map((item) => (
          <li key={item} className="border-t border-black/8">
            <span className={item.includes("basil") ? "rounded-[0.25em] bg-[#ffe27a] px-[0.3em] -ml-[0.3em]" : ""}>
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
    <div className="relative w-[46%] sm:w-[52%]">
      <Image src={pasta} alt="" fill sizes="(min-width: 70rem) 36rem, 55vw" className="object-cover object-[46%_50%]" />
    </div>
  </div>
);

const Sharing = () => (
  <section id="sharing" className="overflow-hidden bg-white">
    <div className="mx-auto max-w-[76rem] px-4 py-24 text-center md:px-6 md:py-36">
      <h2 className="text-headline">Say it. Or show it.</h2>
      <p className="mx-auto mt-5 max-w-[34rem] px-2 text-intro text-ink-soft">
        Share your whole screen, one window or a single tab, without leaving the call.
      </p>
      <div
        role="img"
        aria-label="A recipe page shared during a call, with your own camera in the corner"
        className="reveal stage-art mx-auto mt-14 text-left md:mt-18"
      >
        <div className="relative flex aspect-[4/5] flex-col overflow-hidden rounded-[1.75rem] bg-black p-[3cqw] pt-[14cqw] pb-[20cqw] text-[1.85cqw] shadow-[0_3rem_6rem_-2rem_rgb(20_20_50/0.45)] sm:aspect-[16/10] sm:rounded-[2.25rem] sm:p-[5.4cqw] sm:pt-[6.4cqw] sm:pb-[8.6cqw] sm:text-[0.9cqw]">
          <MiniPill className="top-[1em] text-[2em] sm:top-[1.35em] sm:text-[1.15em]">
            Guest <span className="text-white/70 tabular-nums">12:04</span>
          </MiniPill>
          <div className="flex flex-1 flex-col overflow-hidden rounded-[1em] text-ink">
            <BrowserBar title="Spaghetti al pomodoro" />
            <Recipe />
          </div>
          <MiniControls className="bottom-[1em] text-[2.1em] sm:bottom-[1.2em] sm:text-[1.2em]" />
          <div className="absolute right-[5cqw] bottom-[22cqw] aspect-[3/4] w-[18cqw] overflow-hidden rounded-[3cqw] shadow-[0_1rem_2.5rem_rgb(0_0_0/0.45)] ring-1 ring-white/25 sm:right-[2cqw] sm:bottom-[2cqw] sm:aspect-[16/10] sm:w-[17cqw] sm:rounded-[1.4cqw]">
            <Image src={herTile} alt="" fill sizes="13rem" className="-scale-x-100 object-cover object-[50%_40%]" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Sharing;
