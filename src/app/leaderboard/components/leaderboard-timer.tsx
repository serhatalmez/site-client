import React, { useEffect, useState } from "react";

import { Icons } from "@/constants/icons";

interface LeaderboardTimerProps {
  endDate: string | undefined;
  variant?: "default" | "boxed";
  duration?: "MONTHLY" | "WEEKLY" | "DAILY";
}

const LeaderboardTimer: React.FC<LeaderboardTimerProps> = ({
  endDate,
  variant = "default",
  duration,
}) => {
  const [timeUnits, setTimeUnits] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    const updateTimer = () => {
      if (endDate) {
        const end = new Date(endDate).getTime();
        const now = new Date().getTime();
        const difference = end - now;

        if (difference > 0) {
          const days = Math.floor(difference / (1000 * 60 * 60 * 24));
          const hours = Math.floor(
            (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
          );
          const minutes = Math.floor(
            (difference % (1000 * 60 * 60)) / (1000 * 60),
          );
          const seconds = Math.floor((difference % (1000 * 60)) / 1000);

          setTimeUnits({
            days: days.toString().padStart(2, "0"),
            hours: hours.toString().padStart(2, "0"),
            minutes: minutes.toString().padStart(2, "0"),
            seconds: seconds.toString().padStart(2, "0"),
          });
        }
      }
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, [endDate]);

  if (variant === "boxed") {
    return (
      <div className="relative flex h-12 items-center justify-center gap-8 rounded bg-gray-secondary p-2 px-4 shadow-top-three">
        {/* Days */}
        <div className="z-10 flex h-full w-1/4 flex-col items-center gap-0.5">
          <span className="w-full text-center text-sm font-semibold uppercase tabular-nums leading-4 text-gold-main">
            {timeUnits.days}
          </span>
          <span className="text-xs leading-3 tracking-tight text-white">
            Days
          </span>
        </div>

        {/* Hours */}
        <div className="z-10 flex h-full w-1/4 flex-col items-center gap-0.5">
          <span className="w-full text-center text-sm  font-semibold uppercase tabular-nums leading-4 text-gold-main">
            {timeUnits.hours}
          </span>
          <span className="text-xs leading-3 tracking-tight text-white">
            Hours
          </span>
        </div>

        {/* Minutes */}
        <div className="z-10 flex h-full w-1/4 flex-col items-center gap-0.5">
          <span className="w-full text-center text-sm font-semibold uppercase tabular-nums leading-4 text-gold-main">
            {timeUnits.minutes}
          </span>
          <span className="text-xs leading-3 tracking-tight text-white">
            Mins
          </span>
        </div>

        {/* Seconds */}
        <div className="z-10 flex h-full w-1/4 flex-col items-center gap-0.5">
          <span className="w-full text-center text-sm font-medium uppercase tabular-nums leading-4 text-white/40">
            {timeUnits.seconds}
          </span>
          <span className="text-xs leading-3 tracking-tight text-white">
            Seconds
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-row items-center gap-2 rounded  bg-gray-secondary  px-4 py-2.5 shadow-gray max-md:w-full">
      <span className="flex items-center gap-1 text-xs font-semibold uppercase text-gray-extra-light">
        <Icons.ClockStopwatch className="size-4" />
        {duration}
      </span>
      <span className="text-xs font-semibold tabular-nums tracking-widest text-white">
        {`${timeUnits.days}:${timeUnits.hours}:${timeUnits.minutes}:${timeUnits.seconds}`}
      </span>
    </div>
  );
};

export default LeaderboardTimer;
