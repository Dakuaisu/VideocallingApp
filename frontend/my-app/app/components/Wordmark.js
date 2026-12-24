import Link from "next/link";
import { BrandMark } from "./icons";

const Wordmark = () => (
  <Link
    href="/"
    prefetch={false}
    className="flex items-center gap-2 text-[1.1875rem] font-semibold tracking-[-0.015em]"
  >
    <BrandMark className="size-[1.375rem]" />
    VideoCall
  </Link>
);

export default Wordmark;
