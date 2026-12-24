import { CameraIcon, CloseIcon, LockIcon, MicIcon, ScreenIcon } from "../icons";

export const Laptop = ({ children }) => (
  <div className="laptop">
    <div className="laptop-lid">
      <div className="laptop-screen">{children}</div>
    </div>
    <div className="laptop-base" />
  </div>
);

export const Phone = ({ children }) => (
  <div className="phone">
    <div className="phone-frame">
      <div className="phone-screen">
        {children}
        <span className="phone-island" />
      </div>
    </div>
  </div>
);

export const BrowserBar = ({ title }) => (
  <div className="relative flex h-[3.1em] shrink-0 items-center justify-center bg-[#f3f3f5] text-[#4a4a4f]">
    <span className="absolute left-[1.3em] flex gap-[0.62em]">
      {[0, 1, 2].map((dot) => (
        <i key={dot} className="size-[0.92em] rounded-full bg-[#cfcfd4]" />
      ))}
    </span>
    <span className="flex h-[1.95em] w-[36%] items-center justify-center gap-[0.4em] rounded-[0.55em] bg-[#e3e3e8]">
      <LockIcon className="size-[0.85em]" />
      <span className="text-[0.95em]">{title}</span>
    </span>
  </div>
);

export const MiniPill = ({ children, className = "" }) => (
  <div className={`mini-pill glass absolute left-1/2 -translate-x-1/2 ${className}`}>{children}</div>
);

export const MiniControls = ({ className = "" }) => (
  <div className={`mini-controls glass absolute left-1/2 -translate-x-1/2 ${className}`}>
    <span>
      <MicIcon />
    </span>
    <span>
      <CameraIcon />
    </span>
    <span>
      <ScreenIcon />
    </span>
    <span>
      <CloseIcon />
    </span>
  </div>
);
