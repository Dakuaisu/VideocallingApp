import { useId } from "react";

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const Icon = ({ className = "size-6", children }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    {children}
  </svg>
);

const Slashed = ({ className, children }) => {
  const id = useId();
  return (
    <Icon className={className}>
      <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <rect width="24" height="24" fill="#fff" />
        <path d="M3.6 3.2 20.8 20.4" stroke="#000" strokeWidth="5" />
      </mask>
      <g mask={`url(#${id})`}>{children}</g>
      <path d="M3.6 3.2 20.8 20.4" {...line} />
    </Icon>
  );
};

const camera = (
  <path d="M4.9 5.75h8.2A2.9 2.9 0 0 1 16 8.65v6.7a2.9 2.9 0 0 1-2.9 2.9H4.9A2.9 2.9 0 0 1 2 15.35v-6.7a2.9 2.9 0 0 1 2.9-2.9Zm12.6 4.7 2.95-2.36c.63-.5 1.55-.06 1.55.74v6.34c0 .8-.92 1.25-1.55.74l-2.95-2.36v-3.1Z" />
);

const mic = (
  <>
    <rect x="8.4" y="2.2" width="7.2" height="12.2" rx="3.6" />
    <path d="M5.3 11.2a6.7 6.7 0 0 0 13.4 0M12 18v3.1M8.9 21.2h6.2" {...line} />
  </>
);

export const CameraIcon = (props) => <Icon {...props}>{camera}</Icon>;
export const CameraOffIcon = (props) => <Slashed {...props}>{camera}</Slashed>;
export const MicIcon = (props) => <Icon {...props}>{mic}</Icon>;
export const MicOffIcon = (props) => <Slashed {...props}>{mic}</Slashed>;

export const ScreenIcon = (props) => (
  <Icon {...props}>
    <rect x="2.4" y="3.9" width="19.2" height="13.4" rx="3" {...line} />
    <path d="M12 13.9V7.6M9.3 10 12 7.3l2.7 2.7M8.6 20.7h6.8" {...line} />
  </Icon>
);

export const CloseIcon = (props) => (
  <Icon {...props}>
    <path d="m6.2 6.2 11.6 11.6M17.8 6.2 6.2 17.8" {...line} strokeWidth="2.6" />
  </Icon>
);

export const CheckIcon = (props) => (
  <Icon {...props}>
    <path d="m5 12.8 4.6 4.7L19 7.2" {...line} strokeWidth="2.3" />
  </Icon>
);

export const ArrowRightIcon = (props) => (
  <Icon {...props}>
    <path d="M5 12h13.4M12.9 6.3l5.7 5.7-5.7 5.7" {...line} strokeWidth="2.1" />
  </Icon>
);

export const ChevronIcon = (props) => (
  <Icon {...props}>
    <path d="m9 5.5 6.5 6.5L9 18.5" {...line} strokeWidth="2.3" />
  </Icon>
);

export const PersonIcon = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="8.2" r="4.3" />
    <path d="M3.9 20.6c0-4 3.6-6.5 8.1-6.5s8.1 2.5 8.1 6.5c0 .8-.6 1.4-1.4 1.4H5.3c-.8 0-1.4-.6-1.4-1.4Z" />
  </Icon>
);

export const LockIcon = (props) => (
  <Icon {...props}>
    <rect x="5" y="10.2" width="14" height="10.8" rx="2.8" />
    <path d="M8.2 10V7.4a3.8 3.8 0 0 1 7.6 0V10" {...line} />
  </Icon>
);

export const BrandMark = ({ className = "size-6" }) => (
  <Icon className={className}>
    <path d="M10.75 4.2v15.6c0 .7-.62 1.24-1.3 1.08A9.1 9.1 0 0 1 2.5 12a9.1 9.1 0 0 1 6.95-8.88c.68-.16 1.3.38 1.3 1.08Z" />
    <path
      d="M13.25 4.2v15.6c0 .7.62 1.24 1.3 1.08A9.1 9.1 0 0 0 21.5 12a9.1 9.1 0 0 0-6.95-8.88c-.68-.16-1.3.38-1.3 1.08Z"
      fill="var(--color-action)"
    />
  </Icon>
);
