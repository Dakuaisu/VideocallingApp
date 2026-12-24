import { useEffect, useState } from "react";

const DELAY = 4000;

const useIdle = (isActive) => {
  const [isIdle, setIsIdle] = useState(false);

  useEffect(() => {
    if (!isActive) return;

    let timer;
    const wake = (event) => {
      setIsIdle(false);
      clearTimeout(timer);
      const isRestingOnButton = event?.pointerType !== "touch" && event?.target.closest?.("button");
      if (!isRestingOnButton) timer = setTimeout(() => setIsIdle(true), DELAY);
    };

    wake();
    const events = ["pointermove", "pointerdown", "keydown"];
    events.forEach((name) => window.addEventListener(name, wake));
    return () => {
      clearTimeout(timer);
      events.forEach((name) => window.removeEventListener(name, wake));
      setIsIdle(false);
    };
  }, [isActive]);

  return isIdle;
};

export default useIdle;
