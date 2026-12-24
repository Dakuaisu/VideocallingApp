import Image from "next/image";
import Link from "next/link";
import herWide from "./photos/her-wide.jpg";
import herTile from "./photos/her-tile.jpg";
import himPhone from "./photos/him-phone.jpg";
import himTile from "./photos/him-tile.jpg";
import { ChevronIcon } from "../icons";
import { BrowserBar, Laptop, MiniControls, MiniPill, Phone } from "./Devices";

const inset = "absolute overflow-hidden ring-1 ring-white/25 shadow-[0_0.6em_2.2em_rgb(0_0_0/0.35)]";

const Hero = () => (
  <section className="relative overflow-hidden bg-linear-to-b from-white via-white to-mist">
    <div className="px-6 pt-12 text-center">
      <h1 className="animate-rise text-hero">
        Face to face.
        <br />
        Browser to browser.
      </h1>
      <p className="animate-rise mx-auto mt-5 max-w-[36rem] text-intro text-ink-soft [animation-delay:90ms]">
        Video calls that open in a tab. No account, no download.
      </p>
      <div className="animate-rise mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 [animation-delay:180ms]">
        <Link href="/chat" className="pill h-12 bg-action px-6 text-body text-white hover:bg-action-hover">
          Join a room
        </Link>
        <a href="#steps" className="group inline-flex items-center text-body text-link">
          <span className="group-hover:underline">See how it works</span>
          <ChevronIcon className="ml-0.5 size-3.5" />
        </a>
      </div>
    </div>

    <div
      role="img"
      aria-label="A laptop and a phone showing both ends of the same video call"
      className="animate-rise relative mx-auto mt-10 w-[122%] max-w-[67rem] -translate-x-[9%] pb-14 [animation-delay:260ms] [animation-duration:1300ms] sm:w-full sm:translate-x-0 md:px-6 md:pb-28"
    >
      <div className="absolute inset-x-[4%] top-[6%] bottom-[14%] -z-0 bg-[radial-gradient(40%_60%_at_22%_70%,rgb(255_170_120/0.5),transparent),radial-gradient(50%_65%_at_68%_40%,rgb(90_170_240/0.42),transparent)] blur-3xl" />
      <div className="relative">
        <Laptop>
          <BrowserBar title="sunday-lunch-42" />
          <div className="relative flex-1">
            <Image
              src={herWide}
              alt=""
              fill
              priority
              sizes="(min-width: 67rem) 54rem, 115vw"
              className="object-cover object-[50%_35%]"
            />
            <MiniPill className="top-[1.5em]">
              Guest <span className="text-white/70 tabular-nums">4:12</span>
            </MiniPill>
            <MiniControls className="bottom-[1.6em]" />
            <div className={`${inset} right-[1.8em] bottom-[1.8em] aspect-[16/10] w-[17.5em] rounded-[1.4em]`}>
              <Image src={himTile} alt="" fill sizes="13rem" className="-scale-x-100 object-cover object-[50%_18%]" />
            </div>
          </div>
        </Laptop>
        <div className="hero-phone absolute bottom-[-1.5%] left-[11%] w-[23%] sm:left-[3%] sm:w-[20.5%]">
          <Phone>
            <Image src={himPhone} alt="" fill priority sizes="(min-width: 67rem) 14rem, 32vw" className="object-cover" />
            <MiniControls className="bottom-[1.8em]" />
            <div className={`${inset} right-[1em] bottom-[7.6em] aspect-[3/4] w-[6.6em] rounded-[1.3em]`}>
              <Image src={herTile} alt="" fill sizes="6rem" className="-scale-x-100 object-cover object-[50%_40%]" />
            </div>
          </Phone>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
