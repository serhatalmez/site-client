import { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";
import { useAppStore } from "@/features/app/store";

export default function HeaderTimer() {
  const [timeLeft, setTimeLeft] = useState<string>("0.00");
  const [timerWidth, setTimerWidth] = useState<number>(0);

  const { startingAt } = useRouletteContext();

  const { getServerTime } = useAppStore(
    useShallow((state) => ({ getServerTime: state.getServerTime })),
  );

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
    <div className="relative mt-8 w-full max-md:mt-2">
      <p className="m-0 mb-1 text-lg tabular-nums text-white">{timeLeft}s</p>
      <div className="relative h-[5px] w-full overflow-hidden rounded bg-gray-main shadow">
        <div
          className="transation-all duration-50 h-full rounded bg-gold-main"
          style={{ width: `${timerWidth}%` }}
        />
      </div>
    </div>
  );
}
