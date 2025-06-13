"use client";

import { useMutation } from "@tanstack/react-query";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { rouletteColors } from "@/app/spin/constants/colors";
import type { IRouletteRound } from "@/app/spin/constants/types";
import { ERouletteColors } from "@/app/spin/constants/types";
import AnimatedNumber from "@/components/animated-number";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { GameType } from "@/features/site/types";
import { placeBet as placeRouletteBet } from "@/features/spin/domains";
import { ERouletteStates } from "@/features/spin/types";
import { cn } from "@/lib/utils";
import { ButtonContexts, ButtonTypes } from "@/types/google";
import { trackBet, trackButtonClick } from "@/utils/google";
import {
  colorToClassName,
  colorToNumber,
  colorToPlayedClassName,
  getBaitAdditionalColor,
  numberToColor,
} from "@/utils/number-to-color";
import { settings } from "@/utils/settings";

import DesktopBetListItem from "./desktop-bet-container";
import { getMultiplierColor } from "./helpers/bet-container-utils";
import { getBetsWithColor, getImagePath } from "./helpers/utils";
import MobileBetListItem from "./mobile-bet-container";

interface IColorsThatPlayed {
  color: ERouletteColors;
  amount: number;
}

const decorationConfig = {
  [ERouletteColors.BLACK]: {
    image: "/assets/summer/fish.webp",
    alt: "Summer fish icon",
    position: "-left-3 -top-3",
    width: 32,
    height: 24,
  },
  [ERouletteColors.BAIT]: {
    image: "/assets/summer/beach-umbrella.webp",
    alt: "Beach umbrella icon",
    position: "right-1 -top-6",
    width: 32,
    height: 24,
  },
  [ERouletteColors.GOLD]: {
    image: "/assets/summer/ice-cream.webp",
    alt: "Ice cream icon",
    position: "right-1 -top-5",
    width: 32,
    height: 24,
  },
  [ERouletteColors.RED]: {
    image: "/assets/summer/shell.webp",
    alt: "shell icon",
    position: "-right-4 top-10",
    width: 32,
    height: 24,
  },
};

const BetContainer = ({
  localBetAmount,
  round,
}: {
  localBetAmount: number;
  round: IRouletteRound;
}) => {
  const { me, houseEdge } = useAppStore(
    useShallow((state) => ({ me: state.me, houseEdge: state.houseEdge })),
  );

  const { mutate: placeBet } = useMutation({
    mutationFn: placeRouletteBet,
    onSuccess: (res, req) => {
      if (res.success && res.data) {
        trackBet(
          res.data.transactionId,
          houseEdge.ROULETTE,
          GameType.ROULETTE,
          req.amount,
        );
      }
    },
  });

  const [colorsThatPlayed, setColorsThatPlayed] = useState<IColorsThatPlayed[]>(
    [],
  );

  const [winningColor, setWinningColor] = useState<string>("");
  const [additionalWinningColor, setAdditionalWinningColor] =
    useState<string>("");

  useEffect(() => {
    if (!round.result) return;

    setWinningColor(numberToColor(round.result).toUpperCase());
    setAdditionalWinningColor(getBaitAdditionalColor(round.result) || "");
  }, [round]);

  const handlePlaceBet = (amount: number, color: ERouletteColors) => {
    trackButtonClick({
      button_type: ButtonTypes.PLAY_GAME,
      button_context: ButtonContexts.GAME_PAGE,
      game_name: "roulette",
    });

    placeBet({
      amount,
      color,
    });
  };

  useEffect(() => {
    if (!me) return;
    if (!round) return;

    if (round.state === ERouletteStates.FINISHED) {
      setTimeout(() => {
        setColorsThatPlayed([]);
      }, 2500);
      return;
    } else {
      setColorsThatPlayed([]);
    }

    Object.values(ERouletteColors).forEach((color) => {
      const allBets = getBetsWithColor(color, round);
      if (allBets.length > 0) {
        allBets.forEach((bet) => {
          if (bet.id === me?.id) {
            setColorsThatPlayed((prev) => [
              ...prev,
              {
                color,
                amount: bet.amount,
              },
            ]);
          }
        });
      }
    });
  }, [round]);

  return (
    <div className="mt-3 flex w-full flex-col gap-3 lg:mt-8">
      <div className="grid grid-cols-4 justify-normal gap-2 lg:gap-3">
        {Object.values(ERouletteColors).map((color) => {
          const decoration = decorationConfig[color];

          return (
            <div
              key={`bet-container-${color}`}
              className="relative flex flex-col items-center"
            >
              <Image
                width={decoration.width}
                height={decoration.height}
                src={decoration.image}
                alt={decoration.alt}
                className={cn("absolute z-0 opacity-60", decoration.position)}
              />

              <Button
                onClick={() => handlePlaceBet(localBetAmount, color)}
                className={cn(
                  `relative !shadow-none overflow-hidden z-10 flex  w-full transition-all duration-200
                  items-center justify-between rounded-lg px-4 sm:h-[160px] h-[160px] md:h-[96px] lg:h-[60px] md:flex-row flex-col  md:py-0 py-4 md:w-full `,
                  colorToClassName(
                    color.toLowerCase() as "red" | "black" | "gold" | "bait",
                  ),
                  colorsThatPlayed.some((bet) => bet.color === color) &&
                    colorToPlayedClassName(
                      color.toLowerCase() as "red" | "black" | "gold" | "bait",
                    ),
                )}
                disabled={round.state !== ERouletteStates.PREPARATION}
                requiresAuth
              >
                <div className="flex size-full flex-col items-center justify-center lg:flex-row lg:justify-between">
                  <div className="flex w-auto flex-col items-center gap-4 text-base md:flex-row lg:mt-0 ">
                    <Image
                      width={32}
                      height={32}
                      src={
                        settings.eventMode === "xmas"
                          ? `https://cdn.csgold.bet/assets/v2/roulette/xmas/${color.toLowerCase()}.svg`
                          : `${getImagePath(colorToNumber(color))}`
                      }
                      alt={`${color} icon`}
                      style={{ width: 32, height: 32 }}
                    />
                    <span className="truncate text-sm text-white/60">
                      {colorsThatPlayed.some((bet) => bet.color === color) ? (
                        <div className="flex flex-col items-center gap-4 md:flex-row">
                          <div className="flex flex-col items-center gap-1 md:flex-row">
                            <span className="flex text-white/50 ">BET</span>
                            <span className="flex text-white/50 ">PLACED</span>
                          </div>
                        </div>
                      ) : (
                        <span className="flex flex-col items-center gap-1 text-white/50 md:flex-row md:items-start">
                          PLAY{" "}
                          <span>
                            {
                              rouletteColors[
                                color.toUpperCase() as ERouletteColors
                              ].name
                            }
                          </span>
                        </span>
                      )}
                    </span>
                  </div>

                  <div className="flex flex-col items-center lg:flex-row lg:gap-4">
                    {colorsThatPlayed.some((bet) => bet.color === color) && (
                      <div className="flex items-center gap-1">
                        <span className="text-sm text-white">
                          <AnimatedNumber
                            value={
                              colorsThatPlayed.find(
                                (bet) => bet.color === color,
                              )?.amount || 0
                            }
                            showCoins
                            className="mt-1.5"
                          />
                        </span>
                      </div>
                    )}
                    <div
                      className={cn(
                        "md:text-right text-sm font-semibold w-auto pr-0 text-center",
                        getMultiplierColor(color),
                        colorsThatPlayed.some((bet) => bet.color === color) &&
                          "md:flex hidden",
                      )}
                    >
                      X{rouletteColors[color].multiplier}
                    </div>
                  </div>
                </div>
              </Button>
              <div className="mt-3 hidden w-full justify-center lg:flex">
                <DesktopBetListItem
                  key={color}
                  color={color}
                  round={round}
                  winningColor={winningColor}
                  additionalWinningColor={additionalWinningColor}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex gap-px lg:hidden">
        {Object.values(ERouletteColors).map((color, index) => {
          return (
            <MobileBetListItem
              key={color}
              color={color}
              round={round}
              winningColor={winningColor}
              additionalWinningColor={additionalWinningColor}
              index={index}
            />
          );
        })}
      </div>
    </div>
  );
};

export { BetContainer };
