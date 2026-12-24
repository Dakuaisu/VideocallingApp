import Image from "next/image";
import herTile from "./photos/her-tile.jpg";
import himTile from "./photos/him-tile.jpg";

const FACTS = [
  ["Nothing in the middle.", "No server ever sees or stores your video. The two browsers talk to each other."],
  ["Encrypted on the way.", "Browsers encrypt every WebRTC call by default. There’s no setting to find."],
];

const Portrait = ({ src, caption }) => (
  <div className="relative">
    <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] ring-1 ring-white/15 md:rounded-[2.25rem]">
      <Image src={src} alt="" fill sizes="(min-width: 48rem) 18rem, 36vw" className="object-cover" />
    </div>
    <p className="absolute inset-x-0 top-full mt-3 text-[0.8125rem] text-[#a1a1a6] md:mt-4 md:text-note">{caption}</p>
  </div>
);

const Direct = () => (
  <section id="direct" className="overflow-hidden bg-black text-white">
    <div className="mx-auto max-w-[70rem] px-6 py-24 text-center md:py-36">
      <h2 className="mx-auto max-w-[13em] text-headline">The shortest distance between two people.</h2>
      <p className="mx-auto mt-6 max-w-[37rem] text-intro text-[#a1a1a6]">
        Your picture and voice go straight from your browser to theirs. The server makes the introduction, then steps
        aside.
      </p>

      <div
        role="img"
        aria-label="A bright line runs directly between two people. A dimmer dashed line passes through a server above it."
        className="reveal mt-16 grid grid-cols-[35%_1fr_35%] items-center md:mt-20 md:grid-cols-[27%_1fr_27%]"
      >
        <Portrait src={himTile} caption="Your browser" />
        <div className="relative">
          <div className="absolute inset-x-0 bottom-1/2 h-24 md:h-32">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none">
              <path
                d="M0 72C14 72 12 14 34 14H66C88 14 86 72 100 72"
                stroke="#5b5b60"
                strokeWidth="1.5"
                strokeDasharray="3 5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <span className="absolute top-[14%] left-1/2 -translate-1/2 rounded-full border border-[#3a3a3e] bg-[#161618] px-3 py-1 text-fine text-[#a1a1a6] md:px-4 md:py-1.5 md:text-[0.8125rem]">
              Server
            </span>
          </div>
          <div className="beam">
            <span className="beam-signal" />
            <span className="beam-signal" />
          </div>
        </div>
        <Portrait src={herTile} caption="Theirs" />
      </div>

      <dl className="mx-auto mt-28 grid max-w-[54rem] gap-x-14 gap-y-8 text-left text-body md:mt-36 md:grid-cols-2">
        {FACTS.map(([term, detail]) => (
          <div key={term}>
            <dt className="inline font-semibold">{term} </dt>
            <dd className="inline text-[#a1a1a6]">{detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Direct;
