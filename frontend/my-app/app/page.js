import Image from "next/image";
import Link from "next/link";
import Direct from "./components/landing/Direct";
import Hero from "./components/landing/Hero";
import Sharing from "./components/landing/Sharing";
import Steps from "./components/landing/Steps";
import Wordmark from "./components/Wordmark";
import appIcon from "./icon.svg";
import "./landing.css";

const SECTIONS = [
  ["#direct", "Direct calls"],
  ["#steps", "How it works"],
  ["#sharing", "Screen sharing"],
];

export default function Home() {
  return (
    <>
      <header className="site-header sticky top-0 z-50 border-b border-black/8 bg-white/80 backdrop-blur-xl backdrop-saturate-[1.8]">
        <nav aria-label="Main" className="mx-auto flex h-13 max-w-[70rem] items-center gap-8 px-6">
          <Wordmark />
          <ul className="ml-auto hidden gap-7 text-[0.8125rem] md:flex">
            {SECTIONS.map(([href, label]) => (
              <li key={href}>
                <a href={href} className="opacity-80 transition-opacity hover:opacity-100">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <Link
            href="/chat"
            className="pill ml-auto h-8 bg-action px-4 text-[0.8125rem] font-medium text-white hover:bg-action-hover md:ml-0"
          >
            Join
          </Link>
        </nav>
      </header>

      <main>
        <Hero />
        <Direct />
        <Steps />
        <Sharing />
        <section className="bg-mist px-6 py-28 text-center md:py-40">
          <Image src={appIcon} alt="" className="mx-auto size-24 drop-shadow-[0_14px_24px_rgb(0_80_170/0.3)]" />
          <h2 className="mt-9 text-headline">Go on. Call them.</h2>
          <Link href="/chat" className="pill mt-9 h-12 bg-action px-6 text-body text-white hover:bg-action-hover">
            Join a room
          </Link>
        </section>
      </main>

      <footer className="bg-mist">
        <div className="mx-auto max-w-[70rem] px-6 pb-12 text-fine text-ink-soft">
          <div className="space-y-2 border-t border-line pt-5">
            <p>
              Calls connect directly between browsers. Some office and mobile networks block direct connections, and
              calls from those may not go through.
            </p>
            <p>Rooms don’t have passwords. Anyone who knows a room ID can join it.</p>
            <p>Photography by Kampus Production, Antoni Shkraba and Luisa Bastidas on Pexels.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
