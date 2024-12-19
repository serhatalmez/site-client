import React, { useEffect, useState } from "react";

interface LeaderboardTimerProps {
  endDate: string | undefined;
  variant?: "default" | "boxed";
}

const LeaderboardTimer: React.FC<LeaderboardTimerProps> = ({
  endDate,
  variant = "default",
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
      <div className="relative flex h-12 w-60 flex-row items-center justify-center gap-8 overflow-hidden rounded bg-black/20 p-2 shadow-sm">
        {/* Glow effect */}
        <div className="absolute -top-8 left-14 h-6 w-32 rounded-full bg-gold-main/[0.2] blur-lg" />

        {/* Days */}
        <div className="z-10 flex h-7 w-9 flex-col items-center gap-0.5">
          <span className="w-full text-center text-sm font-semibold uppercase leading-4 text-gold-main">
            {timeUnits.days}
          </span>
          <span className="text-xs font-semibold leading-3 tracking-tight text-white">
            Days
          </span>
        </div>

        {/* Hours */}
        <div className="z-10 flex size-7 flex-col items-center gap-0.5">
          <span className="w-full text-center text-sm font-semibold uppercase leading-4 text-gold-main">
            {timeUnits.hours}
          </span>
          <span className="text-xs font-semibold leading-3 tracking-tight text-white">
            Hours
          </span>
        </div>

        {/* Minutes */}
        <div className="z-10 flex h-7 w-6 flex-col items-center gap-0.5">
          <span className="w-full text-center text-sm font-semibold uppercase leading-4 text-gold-main">
            {timeUnits.minutes}
          </span>
          <span className="text-xs font-semibold leading-3 tracking-tight text-white">
            Mins
          </span>
        </div>

        {/* Seconds */}
        <div className="z-10 flex h-7 w-10 flex-col items-center gap-0.5">
          <span className="w-full text-center text-sm font-semibold uppercase leading-4 text-white/40">
            {timeUnits.seconds}
          </span>
          <span className="text-xs font-semibold leading-3 tracking-tight text-white">
            Seconds
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-row items-center gap-4 rounded-md border border-gray-b bg-gray-secondary px-4 py-2.5 shadow-inner-sm">
      <span className="text-xs font-bold uppercase text-white">DAILY</span>
      <span className="text-xs font-bold text-foreground">
        {`${timeUnits.days}:${timeUnits.hours}:${timeUnits.minutes}:${timeUnits.seconds}`}
      </span>
    </div>
  );
};

export default LeaderboardTimer;
