"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

import { Loader } from "@/app/roulette/components/BetContainer/Loader";
import { rouletteColors } from "@/app/roulette/constants/colors";
import { BetAnimatedNumber } from "@/components/BetAnimatedNumber";
import { BetItem } from "@/components/BetItem/BetItem";
import { Button } from "@/components/ui/button";
import { useAppContext } from "@/contexts/AppContext/AppContext";
import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";
import {
  ERouletteColors,
  ERouletteStates,
} from "@/contexts/RouletteContext/types";
import { generateSha256Hash } from "@/utils/generateSha256Hash";
import { numberToColor } from "@/utils/numberToColor";

import { Header } from "../Header";

const BetContainer = () => {
  const { me, isMobile, isSiteLoading } = useAppContext();
  const { round, placeBet, betAmount } = useRouletteContext();

  const [winningColor, setWinningColor] = useState<string>("");

  const calculateColorTotalAmount = (color: ERouletteColors) => {
    const bets = round.bets[color];
    const amount = Object.keys(bets).reduce((sum, key) => {
      sum += bets[key].amount;
      return sum;
    }, 0);

    return round.state === ERouletteStates.FINISHED
      ? winningColor == color
        ? amount * (color == "GOLD" ? 14 : 2)
        : 0
      : amount;
  };

  useEffect(() => {
    if (!round.result) return;

    setWinningColor(numberToColor(round.result).toUpperCase());
  }, [round.result]);

  const getBetsWithColor = (color: ERouletteColors) => {
    const bets = round.bets[color];

    return Object.keys(bets)
      .map((key) => bets[key])
      .sort((a, b) => b.amount - a.amount);
  };

  const getBgImageForColor = (color: ERouletteColors) => {
    switch (color) {
      case ERouletteColors.GOLD:
        return "bg-gold-card text-black";
      case ERouletteColors.RED:
        return "bg-white-card text-black";
      case ERouletteColors.BLACK:
        return "bg-dark-card text-white";
    }
  };

  const getTextColorForColor = (color: ERouletteColors) => {
    switch (color) {
      case ERouletteColors.GOLD:
        return "text-[#FBE5B6]";
      case ERouletteColors.RED:
        return "text-[#ABABAB]";
      case ERouletteColors.BLACK:
        return "text-[#404040]";
    }
  };

  return (
    <div className="mt-16 flex flex-col gap-3 px-[186px]">
      {/* grid-template-columns: 1fr 1fr 1fr; */}
      <div className="grid grid-cols-3 gap-20">
        {Object.values(ERouletteColors).map((color) => {
          const lowerColor = color.toLowerCase();

          return (
            <div
              key={`bet-container-${color}`}
              className="margin-0 flex flex-col items-center"
            >
              <Button
                onClick={() => placeBet(color)}
                className="z-0 flex h-[66px] w-full items-center justify-between rounded-md px-4"
                variant={isSiteLoading ? "skeleton" : color.toLowerCase() as "gold" | "red" | "black"}
                {...(round.state !== ERouletteStates.PREPARATION ||
                  !betAmount ||
                  betAmount <= 0
                  ? {
                    disabled: true,
                  }
                  : {
                    shadows: color.toLowerCase() as "gold" | "red" | "black",
                  })}
              >
                {!isSiteLoading && (
                  <>
                    <div className="flex items-center justify-center gap-4 text-base">
                      <Image
                        width={26}
                        height={26}
                        src={`/assets/v2/roulette/${color.toLowerCase()}.svg`}
                        alt={`${color} icon`}
                      />
                      <span>Place Bet</span>
                    </div>
                    <div
                      className={twMerge(
                        "rounded-md text-base font-bold",
                        getTextColorForColor(color),
                      )}
                    >
                      Win x{rouletteColors[color].multiplier}
                    </div>
                  </>
                )}
              </Button>

              {(!isMobile && !isSiteLoading) && (
                <div
                  className="mt-12 w-full px-2"
                  key={`bets-container-${lowerColor}`}
                >
                  <div className="font-sm flex w-full items-center justify-between">
                    <div className="flex items-center justify-between gap-2">
                      <Image
                        width={20}
                        height={20}
                        src={`/assets/v2/roulette/${lowerColor}.svg`}
                        alt={`${lowerColor} count`}
                      />
                      <span
                        className={`bet-color- text-right text-white${lowerColor}`}
                      >
                        {color.charAt(0).toUpperCase() +
                          color.slice(1).toLowerCase()}{" "}
                        bets
                      </span>
                    </div>
                    <div className="amount">
                      <span className="gradient-primary">
                        <BetAnimatedNumber
                          value={calculateColorTotalAmount(color)}
                        />
                      </span>
                      <Image
                        width={12}
                        height={12}
                        src="/assets/img/app/coin.svg"
                        alt="Chips"
                      />
                    </div>
                  </div>

                  <div className="bets">
                    {getBetsWithColor(color).length === 0 &&
                      (round.state === "PREPARATION" && !isSiteLoading) && <Loader />}

                    {getBetsWithColor(color).map((bet) => (
                      <BetItem
                        key={`bet-${color}-${bet.id}`}
                        bet={bet}
                        finalized={round.state === ERouletteStates.FINISHED}
                        blink={round.state === ERouletteStates.FINISHED}
                        mine={
                          bet.isAnon
                            ? bet.id === generateSha256Hash(me?.id ?? "")
                            : bet.id === me?.id
                        }
                        multiplier={color.toUpperCase() === "GOLD" ? 14 : 2}
                        won={
                          round.state === ERouletteStates.FINISHED
                            ? numberToColor(round.result || 0).toUpperCase() ===
                            color.toUpperCase()
                            : false
                        }
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {isMobile && <Header />}
    </div>
  );
};

export { BetContainer };
