"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { Box } from "@/components/box";
import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { Icons } from "@/constants/icons";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";
import { ERouletteColors } from "@/contexts/RouletteContext/types";
import { useAppStore } from "@/features/app/store";
import { settings } from "@/utils/settings";

const Header = () => {
  const { isMobile, getServerTime, isSiteLoading } = useAppStore(
    useShallow((state) => ({
      isMobile: state.isMobile,
      getServerTime: state.getServerTime,
      isSiteLoading: state.isSiteLoading,
    })),
  );

  const { startingAt, history, counts } = useRouletteContext();

  const shownHistory = isMobile
    ? [...history].reverse().slice(-5)
    : [...history].reverse();

  const [timeLeft, setTimeLeft] = useState<string>("0.00");
  const [timerWidth, setTimerWidth] = useState<number>(0);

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
  }, [getServerTime, startingAt]);

  const { toggleModal } = useModalContext();

  const rollToColor = (roll: number): string => {
    if (roll >= 1 && roll <= 7) return "red";
    if (roll >= 8 && roll <= 14) return "black";
    return "gold";
  };

  const rollToBgColor = (roll: number): string => {
    if (roll >= 1 && roll <= 7) return "bg-white-card border";
    if (roll >= 8 && roll <= 14) return "bg-dark-card border !border-gray-main";
    return "bg-gold-card border border border-gold-main";
  };

  return (
    <div className="relative flex flex-col items-center justify-center gap-2 px-0.5">
      <div className="flex w-full items-center justify-between">
        <VolumeSlider className="relative w-max" />
        <div className="flex items-center justify-center gap-1 p-2">
          {!isSiteLoading && (
            <>
              {shownHistory.map((entry, index) => (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, x: 20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  key={`entry-${index}`}
                  className={twMerge(
                    "flex h-8 w-8 items-center justify-center rounded-sm brightness-[0.6]",
                    rollToBgColor(entry),
                    index === history.length - 1 && "brightness-[0.9]",
                  )}
                >
                  <Image
                    width={isMobile ? 10 : 16}
                    height={isMobile ? 10 : 16}
                    className="inner-image-roulette"
                    src={
                      settings.eventMode === "xmas"
                        ? `/assets/v2/roulette/xmas/${rollToColor(entry).toLowerCase()}.svg`
                        : `/assets/v2/roulette/${rollToColor(entry).toLowerCase()}.svg`
                    }
                    alt={`${rollToColor(entry)} circle`}
                  />
                </motion.div>
              ))}
            </>
          )}
          {isSiteLoading && (
            <>
              {Array.from({ length: isMobile ? 5 : 10 }).map((_, index) => (
                <div
                  key={index}
                  className="flex size-8 animate-pulse items-center justify-center rounded-sm bg-gray-200"
                >
                  <div className="size-4 rounded-full bg-gray-300" />
                </div>
              ))}
            </>
          )}
        </div>
        <Button
          variant="secondary"
          size="sm-icon"
          onClick={() => toggleModal(EModalType.ROULETTE_INFO, "open")}
          className="right-0 top-0 size-8"
        >
          <Icons.Info />
        </Button>
      </div>

      <Box
        className={twMerge(
          "flex items-center justify-center gap-4 rounded-md border border-gray-17 bg-dark-secondary px-3.5 py-1.5",
          isSiteLoading && "animate-pulse bg-gray-200",
        )}
      >
        {!isSiteLoading ? (
          <>
            {Object.values(ERouletteColors).map((color, index) => (
              <>
                <div
                  key={`count-${index}`}
                  className={twMerge(
                    "bold flex items-center justify-center gap-1",
                  )}
                >
                  <span className="color-white text-sm">{counts[color]}</span>
                  <Image
                    width={12}
                    height={12}
                    src={
                      settings.eventMode === "xmas"
                        ? `/assets/v2/roulette/xmas/${color.toLowerCase()}-counter.svg`
                        : `/assets/v2/roulette/${color.toLowerCase()}-counter.svg`
                    }
                    alt={`${color.toLocaleLowerCase()} count`}
                    className="h-[20px]"
                  />
                </div>
                {index === 0 && <div className="h-4 w-[2px] bg-gray-21" />}
                {index === 1 && <div className="h-4 w-[2px] bg-gray-21" />}
              </>
            ))}
          </>
        ) : (
          <>
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="bold flex w-full items-center justify-center gap-1 px-2"
              >
                <div className="size-4 rounded-full bg-gray-300" />
              </div>
            ))}
          </>
        )}
      </Box>

      <div className="relative mt-8 w-full max-md:mt-2">
        <p className="m-0 mb-1 text-lg tabular-nums text-white">{timeLeft}s</p>
        <div className="relative h-[5px] w-full overflow-hidden rounded bg-gray-main shadow">
          <div
            className="transation-all duration-50 h-full rounded bg-gold-main"
            style={{ width: `${timerWidth}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export { Header };
