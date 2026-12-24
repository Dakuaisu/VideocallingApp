import { PersonIcon } from "../icons";

const Avatar = ({ className = "" }) => (
  <span
    className={`block aspect-square overflow-hidden rounded-full bg-linear-to-b from-[#a9afbc] to-[#7d818c] text-white ${className}`}
  >
    <PersonIcon className="w-full translate-y-[9%]" />
  </span>
);

export default Avatar;
