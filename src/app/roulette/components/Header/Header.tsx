"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

import { Box } from "@/components/Box";
import { useAppContext } from "@/contexts/AppContext";
import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";
import { ERouletteColors } from "@/contexts/RouletteContext/types";
import { Divider } from "@/components/ui/divider";

const Header = () => {
  const { isMobile, getServerTime, isSiteLoading } = useAppContext();
  const { startingAt, history, counts } = useRouletteContext();

  const shownHistory = isMobile
    ? [...history].reverse().slice(-5)
    : [...history].reverse();

  const [timeLeft, setTimeLeft] = useState<string>("0.00");
  const [timerWidth, setTimerWidth] = useState<number>(0);

  useEffect(() => {
    const updateTimer = () => {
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
  }, [startingAt]);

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
    <div className="relative mb-8 flex flex-col items-center justify-center gap-2 px-52">
      <div className="flex items-center justify-center p-2 gap-1">
        {!isSiteLoading && (
          <>
            {shownHistory.map((entry, index) => (
              <div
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
                  src={`/assets/v2/roulette/${rollToColor(
                    entry,
                  ).toLowerCase()}-icon.svg`}
                  alt={`${rollToColor(entry)} circle`}
                />
              </div>
            ))}
          </>
        )}
        {isSiteLoading && (
          <>
            {Array.from({ length: isMobile ? 5 : 10 }).map((_, index) => (
              <div key={index} className="flex h-8 w-8 items-center justify-center rounded-sm bg-gray-200 animate-pulse">
                <div className="h-4 w-4 bg-gray-300 rounded-full" />
              </div>
            ))}
          </>
        )}
      </div>

      <Box className={twMerge("flex items-center justify-center bg-dark-secondary border border-gray-17 rounded-md py-2",
        isSiteLoading && "bg-gray-200 animate-pulse"
      )
      }>
        {!isSiteLoading ? (
          <>
            {Object.values(ERouletteColors).map((color, index) => (
              <div key={`count-${index}`} className={(twMerge(
                "w-full bold flex justify-center items-center gap-1 px-2",
                index === 0 && "border-r-gray-21 border-r-2",
                index === 2 && "border-l-gray-21 border-l-2",
              ))}>
                <span className="color-white text-sm">{counts[color]}</span>
                <Image
                  width={16}
                  height={16}
                  src={`/assets/v2/roulette/${color.toLocaleLowerCase()}-count.svg`}
                  alt={`${color.toLocaleLowerCase()} count`}
                  className="h-[20px]"
                />
              </div>
            ))}
          </>
        ) : (
          <>
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="w-full bold flex justify-center items-center gap-1 px-2">
                <div className="h-4 w-4 bg-gray-300 rounded-full" />
              </div>
            ))}
          </>
        )}
      </Box>

      <div className="relative mt-8 w-full">
        <p className="m-0 mb-1 text-lg font-thin tabular-nums text-white">
          {timeLeft}s
        </p>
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
