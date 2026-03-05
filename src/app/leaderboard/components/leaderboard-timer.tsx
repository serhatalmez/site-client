import { Trans } from "@lingui/react/macro";
import React, { useEffect, useRef } from "react";

import Clock from "@/icons/clock.svg";
interface LeaderboardTimerProps {
  endDate: string | undefined;
  variant?: "default" | "boxed";
  duration?: React.ReactNode;
}

const LeaderboardTimer: React.FC<LeaderboardTimerProps> = ({
  endDate,
  variant = "default",
  duration,
}) => {
  const daysRef = useRef<HTMLSpanElement>(null);
  const hoursRef = useRef<HTMLSpanElement>(null);
  const minutesRef = useRef<HTMLSpanElement>(null);
  const secondsRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const updateTimer = () => {
      if (!endDate) return;

      const end = new Date(endDate).getTime();
      const now = new Date().getTime();
      const difference = end - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24))
          .toString()
          .padStart(2, "0");
        const hours = Math.floor(
          (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        )
          .toString()
          .padStart(2, "0");
        const minutes = Math.floor(
          (difference % (1000 * 60 * 60)) / (1000 * 60),
        )
          .toString()
          .padStart(2, "0");
        const seconds = Math.floor((difference % (1000 * 60)) / 1000)
          .toString()
          .padStart(2, "0");

        if (daysRef.current) daysRef.current.textContent = days;
        if (hoursRef.current) hoursRef.current.textContent = hours;
        if (minutesRef.current) minutesRef.current.textContent = minutes;
        if (secondsRef.current) secondsRef.current.textContent = seconds;
      }
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, [endDate]);

  if (variant === "boxed") {
    return (
      <div className="relative flex h-12 items-center justify-center gap-8 rounded-sm bg-dark-1 p-2 px-4 shadow-top-three">
        {/* Days */}
        <div className="z-10 flex h-full w-1/4 flex-col items-center gap-0.5">
          <span
            className="w-full text-center text-sm font-semibold uppercase tabular-nums leading-4 text-primary"
            ref={daysRef}
          ></span>
          <span className="text-xs leading-3 tracking-tight text-white">
            <Trans id="leaderboard.timer.days">Days</Trans>
          </span>
        </div>

        {/* Hours */}
        <div className="z-10 flex h-full w-1/4 flex-col items-center gap-0.5">
          <span
            className="w-full text-center text-sm  font-semibold uppercase tabular-nums leading-4 text-primary"
            ref={hoursRef}
          ></span>
          <span className="text-xs leading-3 tracking-tight text-white">
            <Trans id="leaderboard.timer.hours">Hours</Trans>
          </span>
        </div>

        {/* Minutes */}
        <div className="z-10 flex h-full w-1/4 flex-col items-center gap-0.5">
          <span
            className="w-full text-center text-sm font-semibold uppercase tabular-nums leading-4 text-primary"
            ref={minutesRef}
          ></span>
          <span className="text-xs leading-3 tracking-tight text-white">
            <Trans id="leaderboard.timer.minutes">Mins</Trans>
          </span>
        </div>

        {/* Seconds */}
        <div className="z-10 flex h-full w-1/4 flex-col items-center gap-0.5">
          <span
            className="w-full text-center text-sm font-medium uppercase tabular-nums leading-4 text-white/40"
            ref={secondsRef}
          ></span>
          <span className="text-xs leading-3 tracking-tight text-white">
            <Trans id="leaderboard.timer.seconds">Seconds</Trans>
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="shadow-gray flex h-full flex-row items-center gap-2  rounded-sm  bg-dark-1 px-4 py-2.5 max-md:w-full">
      <span className="text-gray-4 flex items-center gap-1 text-xs font-semibold uppercase">
        <Clock className="size-4" />
        {duration}
      </span>
      <span className="text-xs font-semibold tabular-nums tracking-widest text-white">
        <span ref={daysRef}>00</span>:<span ref={hoursRef}>00</span>:
        <span ref={minutesRef}>00</span>:<span ref={secondsRef}>00</span>
      </span>
    </div>
  );
};

export default LeaderboardTimer;
