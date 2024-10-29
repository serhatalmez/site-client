"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";

import "@/app/roulette/components/Header/Header.scss";
import { ERouletteColors } from "@/contexts/RouletteContext/types";
import { useAppContext } from "@/contexts/AppContext";

const Header = () => {
  const { isMobile } = useAppContext();
  const { startingIn, history, counts } = useRouletteContext();

  const shownHistory = isMobile
    ? [...history].reverse().slice(-5)
    : [...history].reverse();

  const [timeLeft, setTimeLeft] = useState<string>("0.00");
  const [timerWidth, setTimerWidth] = useState<number>(0);

  useEffect(() => {
    let timeLeftInMs = startingIn;
    let timerId: NodeJS.Timeout | null = null;

    const updateTimer = () => {
      timeLeftInMs = timeLeftInMs - 10;

      if (timeLeftInMs <= 0) {
        setTimeLeft("0.00");
        setTimerWidth(0);
        if (timerId) {
          clearInterval(timerId);
        }
        return 0;
      }

      setTimeLeft((timeLeftInMs / 1000).toFixed(2));
      setTimerWidth(parseFloat(((timeLeftInMs / 15000) * 100).toFixed(2)));

      if (timeLeftInMs <= 0) {
        setTimeLeft("0.00");
        setTimerWidth(0);
      }
    };

    timerId = setInterval(updateTimer, 10);

    return () => clearInterval(timerId);
  }, [startingIn]);

  const rollToColor = (roll: number): string => {
    if (roll >= 1 && roll <= 7) return "red";
    else if (roll >= 8 && roll <= 14) return "black";
    else return "gold";
  };

  return (
    <div className="scoped-class-games-roulette-header">
      <div className="timer-area">
        <h6 className="m-0 mb-2 time-left">{timeLeft}s</h6>
        <div className="timer-progress">
          <div style={{ width: `${timerWidth}%` }}></div>
        </div>
        <span className="mb-2 pt-1">
          {timeLeft !== "0.00" ? "Spinning in..." : "ROLLING"}
        </span>
      </div>

      <div className="history-area">
        {shownHistory.map((entry, index) => (
          <div
            key={`entry-${index}`}
            className={`roll roll-${rollToColor(entry)} ${
              index === history.length - 1 ? "bright" : ""
            }`}
          >
            <Image
              width={isMobile ? 10 : 16}
              height={isMobile ? 10 : 16}
              className="inner-image-roulette"
              src={`/assets/img/games/roulette/${rollToColor(
                entry
              ).toLowerCase()}-inner.svg`}
              alt={`${rollToColor(entry)} circle`}
            />
          </div>
        ))}
      </div>

      <div className="count-area">
        {Object.values(ERouletteColors).map((color, index) => (
          <div key={`count-${index}`} className="count-el">
            <span>{counts[color]}</span>
            <Image
              width={20}
              height={20}
              src={`/assets/img/games/roulette/${color.toLowerCase()}-count.svg`}
              alt={`${color.toLocaleLowerCase()} count`}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export { Header };
