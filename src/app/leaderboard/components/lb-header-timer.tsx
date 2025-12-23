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
  return (
    <div className="relative pointer-events-none flex w-fit select-none items-center justify-center gap-4 rounded-full bg-dark-1 px-6 py-3">
      {settings.eventMode === "xmas" && (
        <ConfigurableSnow
          variant="2" // center
          size="small"
          className="absolute !w-20 top-1 left-1/2 z-0 -translate-x-1/2 -translate-y-1/2"
        />
      )}
      <div className="flex items-center gap-2 uppercase">
        <span
          className="text-lg font-bold tabular-nums text-light-2"
          ref={daysRef}
        ></span>
        <span className="text-base text-light-3 max-md:text-[10px]">DAYS</span>
      </div>
      <div className="flex items-center gap-2 uppercase">
        <span
          className="text-lg font-bold tabular-nums text-light-2"
          ref={hoursRef}
        ></span>
        <span className="text-base text-light-3 max-md:text-[10px]">HOURS</span>
      </div>
      <div className="flex items-center gap-2 uppercase">
        <span
          className="text-lg font-bold tabular-nums text-light-2"
          ref={minutesRef}
        ></span>
        <span className="text-base text-light-3 max-md:text-[10px]">
          MINUTES
        </span>
      </div>
      <div className="flex items-center gap-2 uppercase">
        <span
          className="text-lg font-bold tabular-nums text-light-2"
          ref={secondsRef}
        ></span>
        <span className="text-base text-light-3 max-md:text-[10px]">
          SECONDS
        </span>
      </div>
    </div>
  );
};

export { LBHeaderTimer };

