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
  const { me, isMobile, isSiteLoading } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      isMobile: state.isMobile,
      isSiteLoading: state.isSiteLoading,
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
        return "text-[#FBE5B6]";
      case ERouletteColors.RED:
        return "text-[#ABABAB]";
      case ERouletteColors.BLACK:
        return "text-[#404040]";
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
                className="relative z-0 flex h-[66px] w-full items-center justify-between rounded-md px-4 max-md:h-[133px] max-md:w-full max-md:flex-col max-md:py-5"
                variant={
                  isSiteLoading
                    ? "skeleton"
                    : (color.toLowerCase() as "gold" | "red" | "black")
                }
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
                {!isSiteLoading && (
                  <>
                    <div className="flex items-center justify-center gap-4 text-base max-md:flex-col">
                      <Image
                        width={32}
                        height={32}
                        src={
                          settings.eventMode === "xmas"
                            ? `/assets/v2/roulette/xmas/${color.toLowerCase()}.svg`
                            : `/assets/v2/roulette/${color.toLowerCase()}.svg`
                        }
                        alt={`${color} icon`}
                      />
                      <span>Place Bet</span>
                    </div>
                    <div
                      className={twMerge(
                        "rounded-md text-base font-bold max-md:font-normal",
                        getTextColorForColor(color),
                      )}
                    >
                      Win x{rouletteColors[color].multiplier}
                    </div>
                  </>
                )}
              </Button>

              {!isMobile && !isSiteLoading && (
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
      {/* {isMobile && <Header />} */}

      {/* MOBILE SECTION */}
      {isMobile &&
        !isSiteLoading &&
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
