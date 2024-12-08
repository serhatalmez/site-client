"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { rouletteColors } from "@/app/roulette/constants/colors";
import { BetAnimatedNumber } from "@/components/bet-animated-number";
import { BetItem } from "@/components/bet-item";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";
import {
  ERouletteColors,
  ERouletteStates,
} from "@/contexts/RouletteContext/types";
import { useAppStore } from "@/features/app/store";
import { generateSha256Hash } from "@/utils/generate-sha256-hash";
import { numberToColor } from "@/utils/number-to-color";
import { settings } from "@/utils/settings";

const BetContainer = () => {
  const { me, isMobile } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      isMobile: state.isMobile,
    })),
  );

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

  const getTextColorForColor = (color: ERouletteColors) => {
    switch (color) {
      case ERouletteColors.GOLD:
        return "text-[#000000]";
      case ERouletteColors.RED:
        return "text-[#000000]";
      case ERouletteColors.BLACK:
        return "text-[#FFFFFF]";
    }
  };

  return (
    <div className="mt-16 flex flex-col gap-3 max-md:mt-3">
      <div className="grid grid-cols-3 gap-8 max-md:justify-between max-md:gap-4">
        {Object.values(ERouletteColors).map((color) => {
          const lowerColor = color.toLowerCase();

          return (
            <div
              key={`bet-container-${color}`}
              className="margin-0 flex flex-col items-center"
            >
              <Button
                onClick={() => placeBet(color)}
                className="relative z-0 flex h-[60px] w-full items-center justify-between rounded-md px-4 max-md:h-[140px] max-md:flex-col max-md:py-4 md:w-full"
                variant={color.toLowerCase() as "gold"}
                {...(round.state !== ERouletteStates.PREPARATION ||
                !betAmount ||
                betAmount <= 0
                  ? {
                      disabled: true,
                    }
                  : {
                      shadows: `${color.toLowerCase()}-card` as
                        | "gold-card"
                        | "red-card"
                        | "black-card",
                    })}
              >
                {settings.eventMode === "xmas" && (
                  <div className="absolute -top-1.5 flex w-full items-center justify-center lg:-top-3.5">
                    <Image
                      src="/assets/v2/xmas/snow-center.webp"
                      alt="snow"
                      width={32}
                      height={32}
                      className="z-10 w-full self-center justify-self-center lg:mr-8 lg:max-w-52"
                    />
                  </div>
                )}

                <div className="flex size-full items-center justify-between max-md:flex-col max-md:justify-center">
                  {/* Left section - Icon and Place Bet text */}
                  <div className="flex w-[33%] items-center gap-4 pl-[13px] text-base max-md:w-auto max-md:flex-col max-md:items-center max-md:pl-0 max-md:pt-4">
                    <Image
                      width={32}
                      height={32}
                      src={
                        settings.eventMode === "xmas"
                          ? `/assets/v2/roulette/xmas/${color.toLowerCase()}.svg`
                          : `/assets/v2/roulette/${color.toLowerCase()}.svg`
                      }
                      alt={`${color} icon`}
                      className="max-md:mb-1"
                    />
                    <span className={getTextColorForColor(color)}>
                      Place Bet
                    </span>
                  </div>

                  {/* Right section - Win text */}
                  <div
                    className={twMerge(
                      "w-[33%] pr-[13px] text-right text-base font-bold max-md:mt-2 max-md:w-auto max-md:pr-0 max-md:text-center max-md:font-normal",
                      getTextColorForColor(color),
                    )}
                  >
                    Win x{rouletteColors[color].multiplier}
                  </div>
                </div>
              </Button>

              {!isMobile && (
                <div
                  className="mt-4 w-full rounded-md border border-gray-b bg-dark-secondary p-3"
                  key={`bets-container-${lowerColor}`}
                >
                  <div
                    className={twMerge(
                      "flex w-full items-center justify-between text-sm",
                      getBetsWithColor(color).length > 0 &&
                        "border-b border-white/10 pb-2",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-right text-white">
                        {getBetsWithColor(color).length}
                        &nbsp;Bets
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-primary">
                        <BetAnimatedNumber
                          value={calculateColorTotalAmount(color)}
                        />
                      </span>
                      <Icons.Coin />
                    </div>
                  </div>

                  <div
                    className={twMerge(
                      "bets flex flex-col gap-2",
                      getBetsWithColor(color).length > 0 && "mt-2",
                    )}
                  >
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

      {/* MOBILE SECTION */}
      {isMobile &&
        Object.values(ERouletteColors).map((color) => {
          const lowerColor = color.toLowerCase();

          return (
            <div
              className="mt-4 w-full rounded-md border border-gray-b bg-dark-secondary p-3"
              key={`bets-container-${lowerColor}`}
            >
              <div
                className={twMerge(
                  "flex w-full items-center justify-between text-sm",
                  getBetsWithColor(color).length > 0 &&
                    "border-b border-white/10 pb-2",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-right text-white">
                    {getBetsWithColor(color).length}
                    &nbsp;Bets
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-primary">
                    <BetAnimatedNumber
                      value={calculateColorTotalAmount(color)}
                    />
                  </span>
                  <Icons.Coin />
                </div>
              </div>

              <div
                className={twMerge(
                  "bets flex flex-col gap-2",
                  getBetsWithColor(color).length > 0 && "mt-2",
                )}
              >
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
          );
        })}
    </div>
  );
};

export { BetContainer };
