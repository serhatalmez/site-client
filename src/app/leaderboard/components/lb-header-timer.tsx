import { ConfigurableSnow } from "@/components/snow-assets";
import { settings } from "@/utils/settings";
import { useEffect, useRef } from "react";

interface LBHeaderTimerProps {
  endDate: string | null;
}

const LBHeaderTimer = ({ endDate }: LBHeaderTimerProps) => {
  const daysRef = useRef<HTMLSpanElement>(null);
  const hoursRef = useRef<HTMLSpanElement>(null);
  const minutesRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<SVGCircleElement>(null);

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

        const totalMinutes = 1440; // TODO: This should be dynamic based on event duration
        const remainingMinutes =
          parseInt(hours) * 60 + parseInt(minutes) + parseInt(seconds) / 60;
        const progress = (remainingMinutes / totalMinutes) * 100;
        if (progressRef.current) {
          const circumference = 2 * Math.PI * 52.5;
          progressRef.current.style.strokeDashoffset = `${circumference * (1 - progress / 100)}`;
        }
      }
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, [endDate]);
  return (
    <div className="relative pointer-events-none flex flex-col select-none items-center justify-center gap-4 size-48">
      {settings.eventMode === "xmas" && (
        <ConfigurableSnow
          variant="2" // center
          size="small"
          className="absolute !w-20 top-1 left-1/2 z-0 -translate-x-1/2 -translate-y-1/2"
        />
      )}
      <p className="text-light-4 text-sm font-semibold">Ends in:</p>
      <div className="flex items-center justify-center gap-4">
        <div className="flex items-center gap-0.5 uppercase">
          <span
            className="text-lg font-bold tabular-nums text-light-1  "
            ref={daysRef}
          >
            00
          </span>
          <span className="text-base text-light-4 font-medium  max-md:text-[10px]">
            D
          </span>
        </div>
        <div className="flex items-center gap-0.5 uppercase">
          <span
            className="text-lg font-bold tabular-nums text-light-1  "
            ref={hoursRef}
          >
            00
          </span>
          <span className="text-base text-light-4 font-medium  max-md:text-[10px]">
            H
          </span>
        </div>
        <div className="flex items-center gap-0.5 uppercase">
          <span
            className="text-lg font-bold tabular-nums text-light-1  "
            ref={minutesRef}
          >
            00
          </span>
          <span className="text-base text-light-4 font-medium  max-md:text-[10px]">
            M
          </span>
        </div>
      </div>

      <svg
        className="bg-dark-1 size-full -rotate-90 rounded-full absolute top-0 left-0 -z-10"
        viewBox="0 0 110 110"
      >
        <circle
          cx="55"
          cy="55"
          r="54"
          stroke="#313A43"
          strokeWidth="4"
          fill="none"
        />
        <circle
          ref={progressRef}
          cx="55"
          cy="55"
          r="52.5"
          stroke={"#FFA43F"}
          strokeWidth="2"
          fill="none"
          strokeDasharray={2 * Math.PI * 52.5}
          strokeDashoffset={2 * Math.PI * 52.5}
          strokeLinecap="round"
          className="transition-all duration-300"
        />
      </svg>
    </div>
  );
};

export { LBHeaderTimer };
