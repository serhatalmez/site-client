import { useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { Icons } from "@/constants/icons";
import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

export default function HeaderTimer() {
  const [timeLeft, setTimeLeft] = useState<string>("0.00");
  const [timerWidth, setTimerWidth] = useState<number>(0);
  const { openModal } = useModal(EModalType.ROULETTE_INFO);
  const { isMobile } = useAppStore(
    useShallow((state) => ({ isMobile: state.isMobile })),
  );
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

  const Right = useMemo(() => {
    return (
      <div className="flex items-center justify-end gap-2 max-md:hidden">
        <VolumeSlider className="relative w-max" buttonSize="size-10" left />
        <Button variant="secondary" size="icon" onClick={openModal}>
          <Icons.Info />
        </Button>
      </div>
    );
  }, [openModal]);

  return (
    <div className="relative mt-8 flex w-full flex-col gap-2 max-md:mt-2 max-md:h-full max-md:items-center max-md:justify-center">
      <div className="relative flex justify-between">
        {isMobile ? (
          <>
            <div className="absolute left-0 top-0 z-10 -mt-6 size-full h-8 bg-black/70 blur-lg md:hidden" />
            {timeLeft !== "0.00" && (
              <p className="tabular-nums text-white max-md:z-50 max-md:-mt-6 max-md:flex max-md:flex-col max-md:items-center max-md:text-xl max-md:font-semibold max-md:drop-shadow-lg">
                {timeLeft}s
              </p>
            )}
          </>
        ) : (
          <p className="m-0 text-lg tabular-nums text-white">{timeLeft}s</p>
        )}
        {Right}
      </div>
      <div className="w-full max-md:hidden">
        <div className="relative h-[10px] w-full overflow-hidden rounded-md border border-light-b bg-gray-dark shadow-timer">
          <div
            className="transation-all duration-50 h-full rounded-md bg-gradient-to-r from-gold-main to-gold-light"
            style={{ width: `${timerWidth}%` }}
          />
        </div>
      </div>
    </div>
  );
}
