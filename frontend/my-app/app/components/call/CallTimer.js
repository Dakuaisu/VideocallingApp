import { useEffect, useState } from "react";

const formatCallDuration = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
};

const CallTimer = () => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const startedAt = Date.now();
    const timer = setInterval(() => setSeconds(Math.floor((Date.now() - startedAt) / 1000)), 500);
    return () => clearInterval(timer);
  }, []);

  return (
    <time role="timer" className="text-white/70 tabular-nums">
      {formatCallDuration(seconds)}
    </time>
  );
};

export default CallTimer;
