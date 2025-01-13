import { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import SquareProgress from "@/components/ui/square-progress";
import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";
import { useAppStore } from "@/features/app/store";

export default function HeaderTimer() {
  const [timeLeft, setTimeLeft] = useState<string>("0.00");
  const [timerWidth, setTimerWidth] = useState<number>(0);

  const { startingAt } = useRouletteContext();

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
    <div className="relative flex size-full flex-col items-center justify-center gap-2 lg:-mt-1">
      {timerWidth > 3 && timerWidth < 100 && (
        <>
          <div className="absolute left-1/2 top-1/2 size-20 -translate-x-1/2 -translate-y-1/2 lg:size-32">
            <SquareProgress value={timerWidth} progressColor="#FFD94A" />
          </div>
          <div className="relative flex flex-col items-center">
            <div className="absolute left-0 top-0 z-10 size-full h-8 bg-black/70 blur-lg" />
            <p className="z-50 flex items-center text-xs font-medium tabular-nums text-white drop-shadow-lg lg:text-base lg:font-semibold">
              Rolling in:
            </p>
            <p className="z-50 flex items-center text-sm font-semibold tabular-nums text-white drop-shadow-lg lg:text-xl">
              {timeLeft}s
            </p>
          </div>
        </>
      )}
    </div>
  );
}
