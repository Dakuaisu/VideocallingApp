import { useEffect, useState } from "react";
import { CheckIcon } from "../icons";

const CopyRoomButton = ({ roomId, className }) => {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) return;
    const timer = setTimeout(() => setIsCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [isCopied]);

  const copy = async () => {
    await navigator.clipboard.writeText(roomId);
    setIsCopied(true);
  };

  return (
    <button type="button" onClick={copy} className={className}>
      {isCopied && <CheckIcon className="mr-1.5 size-5" />}
      {isCopied ? "Copied" : "Copy room ID"}
    </button>
  );
};

export default CopyRoomButton;
