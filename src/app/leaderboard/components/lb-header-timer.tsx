import { ConfigurableSnow } from "@/components/snow-assets";
import ClockIcon from "@/icons/clock.svg";
import { cn } from "@/lib/utils";
import { settings } from "@/utils/settings";
import { useEffect, useRef } from "react";

interface LBHeaderTimerProps {
  endDate: string | null;
  showText?: boolean;
  textSize?: "sm" | "lg";
}

const LBHeaderTimer = ({
  endDate,
  showText = true,
  textSize = "lg",
}: LBHeaderTimerProps) => {
  const daysRef = useRef<HTMLSpanElement>(null);
  const hoursRef = useRef<HTMLSpanElement>(null);
  const minutesRef = useRef<HTMLSpanElement>(null);
  const secondsRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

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

        const totalMinutes = 1440; // TODO: This should be dynamic based on event duration
        const remainingMinutes =
          parseInt(hours) * 60 + parseInt(minutes) + parseInt(seconds) / 60;
        const progress = (remainingMinutes / totalMinutes) * 100;
        if (progressRef.current) {
          progressRef.current.style.width = `${progress}%`;
        }
      }
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, [endDate]);
  return (
    <div className="pointer-events-none relative flex h-full select-none flex-col items-center justify-center gap-2">
      {settings.eventMode === "xmas" && (
        <ConfigurableSnow
          variant="2" // center
          size="small"
          className="absolute left-1/2 top-1 z-0 w-20! -translate-x-1/2 -translate-y-1/2"
        />
      )}
      {showText && (
        <p className="text-sm font-semibold text-light-4">Ends in:</p>
      )}
      <div className="flex items-center gap-2">
        <ClockIcon className="mt-0.5 size-4 text-light-4" />
        <div className="flex items-center justify-center gap-4 font-bungee">
          <div className="flex items-center gap-0.5 uppercase">
            <span
              className={cn(
                "text-lg font-bold tabular-nums text-light-1",
                textSize === "sm" ? "text-sm" : "text-lg",
              )}
              ref={daysRef}
              style={{
                textShadow: "0px 3px 0 #707070",
              }}
            >
              00
            </span>
            <span
              className={cn(
                "text-lg font-bold tabular-nums text-light-1",
                textSize === "sm" ? "text-sm" : "text-lg",
              )}
              style={{
                textShadow: "0px 3px 0 #707070",
              }}
            >
              D
            </span>
          </div>
          <div className="flex items-center gap-0.5 uppercase">
            <span
              className={cn(
                "text-lg font-bold tabular-nums text-light-1",
                textSize === "sm" ? "text-sm" : "text-lg",
              )}
              ref={hoursRef}
              style={{
                textShadow: "0px 3px 0 #707070",
              }}
            >
              00
            </span>
            <span
              className={cn(
                "text-lg font-bold tabular-nums text-light-1",
                textSize === "sm" ? "text-sm" : "text-lg",
              )}
              style={{
                textShadow: "0px 3px 0 #707070",
              }}
            >
              H
            </span>
          </div>
          <div className="flex items-center gap-0.5 uppercase">
            <span
              className={cn(
                "text-lg font-bold tabular-nums text-light-1",
                textSize === "sm" ? "text-sm" : "text-lg",
              )}
              ref={minutesRef}
              style={{
                textShadow: "0px 3px 0 #707070",
              }}
            >
              00
            </span>
            <span
              className={cn(
                "text-lg font-bold tabular-nums text-light-1",
                textSize === "sm" ? "text-sm" : "text-lg",
              )}
              style={{
                textShadow: "0px 3px 0 #707070",
              }}
            >
              M
            </span>
          </div>
          <div className="flex items-center gap-0.5 uppercase">
            <span
              className={cn(
                "text-lg font-bold tabular-nums text-light-1",
                textSize === "sm" ? "text-sm" : "text-lg",
              )}
              ref={secondsRef}
              style={{
                textShadow: "0px 3px 0 #707070",
              }}
            >
              00
            </span>
            <span
              className={cn(
                "text-lg font-bold tabular-nums text-light-1",
                textSize === "sm" ? "text-sm" : "text-lg",
              )}
              style={{
                textShadow: "0px 3px 0 #707070",
              }}
            >
              S
            </span>
          </div>
        </div>
      </div>
      <div className="h-1 w-full rounded-full bg-dark-1">
        <div
          ref={progressRef}
          className="h-full rounded-full bg-green-5 transition-all"
          style={{ width: "0%" }}
        />
      </div>
    </div>
  );
};

export { LBHeaderTimer };

