"use client";

import { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import SquareProgress from "@/components/ui/square-progress";
import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";
import { useAppStore } from "@/features/app/store";
import { cn } from "@/lib/utils";

export default function HeaderTimer() {
  const [timeLeft, setTimeLeft] = useState<string>("0.00");
  const [timerWidth, setTimerWidth] = useState<number>(0);

  const { startingAt, round } = useRouletteContext();

  const getServerTime = useAppStore(useShallow((state) => state.getServerTime));

  useEffect(() => {
    const updateTimer = (): void => {
      let diff = startingAt - getServerTime();
      if (diff < 0) diff = 0;
      setTimeLeft((diff / 1000).toFixed(2));
      setTimerWidth(parseFloat(((diff / 15000) * 100).toFixed(2)));
      if (diff <= 0) {
        setTimeLeft("0.00");
        setTimerWidth(0);
      }
      requestAnimationFrame(updateTimer);
    };

    updateTimer();
  }, [startingAt, getServerTime]);

  return (
    <div
      className={cn(
        "relative flex size-full flex-col items-center justify-center gap-2",
      )}
    >
      <div
        className={cn(
          "absolute left-1/2 top-1/2 size-20 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 lg:size-32",
          timerWidth > 0 && round.state === "PREPARATION"
            ? "opacity-100"
            : "opacity-0",
        )}
      >
        <SquareProgress value={timerWidth} progressColor="#FFD94A" />
      </div>
      <div
        className={cn(
          "relative flex flex-col items-center transition-all duration-300",
          timerWidth > 0 && round.state === "PREPARATION"
            ? "opacity-100 scale-100"
            : "opacity-0 scale-0",
        )}
      >
        {/* <div className="absolute left-0 top-0 z-10 size-full h-8 bg-black/70 blur-lg" /> */}
        <p className="z-50 flex items-center text-sm tabular-nums text-white [text-shadow:0px_0px_5px_rgba(0,0,0,0.8)]">
          Rolling in
        </p>
        <p className="z-50 flex items-center font-bebas-neue text-2xl font-semibold tabular-nums text-white [text-shadow:0px_0px_5px_rgba(0,0,0,0.8)]">
          {timeLeft}
        </p>
      </div>
    </div>
  );
}
