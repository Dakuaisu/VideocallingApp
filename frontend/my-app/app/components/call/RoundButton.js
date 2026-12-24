const TONES = {
  plain: "bg-white/15 text-white hover:bg-white/25",
  active: "bg-white text-black hover:bg-white/85",
  answer: "bg-call text-white hover:bg-[#47db6b]",
  end: "bg-end text-white hover:bg-[#ff5a50]",
};

const RoundButton = ({ label, tone = "plain", className = "size-14", children, ...props }) => (
  <button type="button" aria-label={label} className={`pill relative ${TONES[tone]} ${className}`} {...props}>
    {children}
  </button>
);

export default RoundButton;
