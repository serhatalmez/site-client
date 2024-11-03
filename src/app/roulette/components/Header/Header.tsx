"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

import { Box } from "@/components/Box";
import { useAppContext } from "@/contexts/AppContext";
import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";
import { ERouletteColors } from "@/contexts/RouletteContext/types";

const Header = () => {
  const { isMobile, getServerTime } = useAppContext();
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
      <div className="flex items-center justify-center gap-1">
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
      </div>

      <Box className="flex items-center justify-center">
        {Object.values(ERouletteColors).map((color, index) => (
          <div key={`count-${index}`} className="bold flex items-center">
            <span className="color-white text-sm">{counts[color]}</span>
            <Image
              width={36}
              height={20}
              src={`/assets/v2/roulette/${color.toLocaleLowerCase()}-count.svg`}
              alt={`${color.toLocaleLowerCase()} count`}
              className="h-[20px]"
            />
          </div>
        ))}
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
