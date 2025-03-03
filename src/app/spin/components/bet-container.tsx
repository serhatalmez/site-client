"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { rouletteColors } from "@/app/spin/constants/colors";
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
import { colorToClassName, numberToColor } from "@/utils/number-to-color";
import { settings } from "@/utils/settings";

const BetContainer = () => {
  const { me, isMobile } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      isMobile: state.isMobile,
    })),
  );

  const { round, placeBet } = useRouletteContext();

  const [winningColor, setWinningColor] = useState<string>("");

  const calculateColorTotalAmount = (color: ERouletteColors) => {
    const bets = round.bets[color] || {};
    const amount = Object.keys(bets).reduce((sum, key) => {
      sum += bets[key].amount;
      return sum;
    }, 0);

    return round.state === ERouletteStates.FINISHED
      ? winningColor == color
        ? amount * (color == "GOLD" ? 14 : color == "BAIT" ? 7 : 2)
        : 0
      : amount;
  };

  useEffect(() => {
    if (!round.result) return;

    setWinningColor(numberToColor(round.result).toUpperCase());
  }, [round.result]);

  const getBetsWithColor = (color: ERouletteColors) => {
    const bets = round.bets[color] || {};

    // sorting by is user owner of the bet and after that it should be based on the amount
    return Object.keys(bets)
      .map((key) => bets[key])
      .sort((a, b) => {
        if (a.id === me?.id) return -1;
        return b.amount - a.amount;
      });
  };

  const getTextColorForColor = (color: ERouletteColors) => {
    switch (color) {
      case ERouletteColors.GOLD:
        return "text-[#302100]";
      case ERouletteColors.RED:
        return "text-black";
      case ERouletteColors.BLACK:
        return "text-white";
      case ERouletteColors.BAIT:
        return "text-white";
    }
  };

  const getTextForColor = (color: ERouletteColors) => {
    switch (color) {
      case ERouletteColors.GOLD:
        return "Play Gold";
      case ERouletteColors.RED:
        return "Play White";
      case ERouletteColors.BLACK:
        return "Play Black";
      case ERouletteColors.BAIT:
        return "Play Inferno";
    }
  };

  const getMultiplierColor = (color: ERouletteColors) => {
    switch (color) {
      case ERouletteColors.GOLD:
        return "text-[#302100]";
      case ERouletteColors.RED:
        return "text-black";
      case ERouletteColors.BLACK:
        return "text-white";
      case ERouletteColors.BAIT:
        return "text-white";
    }
  };

  const getBlurColor = (color: ERouletteColors) => {
    switch (color) {
      case ERouletteColors.RED:
        return "bg-white";
      case ERouletteColors.BLACK:
        return "bg-[#343940]";
      case ERouletteColors.BAIT:
        return "bg-red-400";
      default:
        return "bg-white";
    }
  };

  return (
    <div className="mt-16 flex flex-col gap-3 max-md:mt-3">
      <div className="grid grid-cols-4 gap-8 max-md:justify-between max-md:gap-2">
        {Object.values(ERouletteColors).map((color) => {
          const lowerColor = color.toLowerCase();

          return (
            <div
              key={`bet-container-${color}`}
              className="margin-0 flex flex-col items-center"
            >
              <Button
                onClick={() => placeBet(color)}
                className={twMerge(
                  "relative overflow-hidden z-0 flex h-[60px] w-full items-center justify-between rounded-[4px] px-4 max-md:h-[140px] max-md:flex-col max-md:py-4 md:w-full",
                  colorToClassName(
                    color.toLowerCase() as "red" | "black" | "gold",
                  ),
                )}
                disabled={round.state !== ERouletteStates.PREPARATION}
              >
                {settings.eventMode === "xmas" && (
                  <div className="absolute -top-1.5 flex w-full items-center justify-center lg:-top-3.5">
                    <Image
                      src="https://cdn.csgold.bet/assets/v2/xmas/snow-center.webp"
                      alt="snow"
                      width={256}
                      height={256}
                      className="z-10 w-full self-center justify-self-center lg:mr-8 lg:max-w-52"
                    />
                  </div>
                )}
                <div
                  className={twMerge(
                    "absolute -left-2 -top-2 h-8 w-1/2 blur-[15px] opacity-50",
                    getBlurColor(color),
                  )}
                />
                <div
                  className={twMerge(
                    "absolute -right-2 -bottom-2 h-8 w-1/2 blur-[15px] opacity-50",
                    getBlurColor(color),
                  )}
                />
                <div className="flex size-full items-center justify-between max-md:flex-col max-md:justify-center">
                  <div className="flex  items-center gap-4 text-base max-md:w-auto max-md:flex-col max-md:items-center max-md:pl-0 max-md:pt-4">
                    <Image
                      width={32}
                      height={32}
                      src={
                        settings.eventMode === "xmas"
                          ? `https://cdn.csgold.bet/assets/v2/roulette/xmas/${color.toLowerCase()}.svg`
                          : `https://cdn.csgold.bet/assets/v2/roulette/v2.2/${color.toLowerCase()}-counter.svg`
                      }
                      alt={`${color} icon`}
                      className="z-10 max-md:mb-1"
                    />
                    <span
                      className={twMerge(
                        "text-sm truncate",
                        getTextColorForColor(color),
                      )}
                    >
                      {getTextForColor(color)}
                    </span>
                  </div>

                  <div
                    className={twMerge(
                      "text-right text-sm font-semibold max-md:w-auto max-md:pr-0 max-md:text-center",
                      getMultiplierColor(color),
                    )}
                  >
                    Win x{rouletteColors[color].multiplier}
                  </div>
                </div>
              </Button>

              {!isMobile && (
                <div
                  className="mt-4 w-full rounded-md border border-gray-secondary bg-gray-main p-3"
                  key={`bets-container-${lowerColor}`}
                >
                  <div
                    className={twMerge(
                      "flex w-full items-center justify-between text-sm",
                      getBetsWithColor(color).length > 0 &&
                        "border-b border-dashed border-white/10 pb-2",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-right text-white">
                        {getBetsWithColor(color).length}
                        &nbsp; Users
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-white">
                        <BetAnimatedNumber
                          value={calculateColorTotalAmount(color)}
                        />
                      </span>
                      <Icons.Coin className="size-4" />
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
                        multiplier={
                          color.toUpperCase() === "GOLD"
                            ? 14
                            : color.toUpperCase() === "BAIT"
                              ? 7
                              : 2
                        }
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
              className="mt-4 w-full rounded-[4px] border border-gray-secondary bg-dark-secondary p-3"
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
                  <span className="text-sm text-gold-main">
                    <BetAnimatedNumber
                      value={calculateColorTotalAmount(color)}
                    />
                  </span>
                  <Icons.Coin className="size-4" />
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
