"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { twMerge } from "tailwind-merge";

import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";

import { ERouletteColors } from "@/contexts/RouletteContext/types";
import { useAppContext } from "@/contexts/AppContext";
import { Box } from "@/components/Box";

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
    else if (roll >= 8 && roll <= 14) return "black";
    else return "gold";
  };

  const rollToBgColor = (roll: number): string => {
    if (roll >= 1 && roll <= 7) return "bg-white-card";
    else if (roll >= 8 && roll <= 14) return "bg-dark-card";
    else return "bg-gold-card";
  };

  return (
    <div className="relative flex flex-col items-center justify-center gap-2 px-52 mb-8">
      <div className="flex items-center justify-center gap-1">
        {shownHistory.map((entry, index) => (
          <div
            key={`entry-${index}`}
            className={twMerge(
              "flex items-center justify-center brightness-[0.6] w-8 h-10 rounded-sm",
              rollToBgColor(entry),
              index === history.length - 1 && "brightness-[0.9]"
            )}
          >
            <Image
              width={isMobile ? 10 : 16}
              height={isMobile ? 10 : 16}
              className="inner-image-roulette"
              src={`/assets/v2/roulette/${rollToColor(
                entry
              ).toLowerCase()}-icon.svg`}
              alt={`${rollToColor(entry)} circle`}
            />
          </div>
        ))}
      </div>

      <Box className="flex items-center justify-center">
        {Object.values(ERouletteColors).map((color, index) => (
          <div key={`count-${index}`} className="flex items-center bold">
            <span className="text-sm color-white">{counts[color]}</span>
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

      <div className="relative w-full mt-8">
        <p className="m-0 text-white text-2xl tabular-nums font-thin">
          {timeLeft}
          <span className="text-lg">s</span>
        </p>
        <div className="relative w-full h-4 bg-gray-main border !border-gray-main shadow rounded overflow-hidden z-[11]">
          <div
            className="bg-gold h-full transation-all duration-100"
            style={{ width: `${timerWidth}%` }}
          />
        </div>
      </div>

      <div className="absolute -bottom-20 w-full flex justify-center items-center z-10">
        <Image
          src="/assets/v2/roulette/spinner.svg"
          alt="roulette-wheel"
          width={48}
          height={48}
        />
      </div>
    </div>
  );
};

export { Header };
