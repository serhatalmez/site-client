"use client";

import { Trans } from "@lingui/react/macro";
import { useMutation } from "@tanstack/react-query";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { rouletteColors } from "@/app/spin/constants/colors";
import AnimatedNumber from "@/components/animated-number";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { GameType } from "@/features/site/types";
import { placeBet as placeRouletteBet } from "@/features/spin/domains";
import type { RouletteRound } from "@/features/spin/types";
import { RouletteColorsEnum, RouletteStatesEnum } from "@/features/spin/types";
import { cn } from "@/lib/utils";
import { ButtonContexts, ButtonTypes } from "@/types/google";
import { trackBet, trackButtonClick } from "@/utils/google";
import {
  colorToClassName,
  colorToPlayedClassName,
  colorToTileImageBorderClassName,
  getBaitAdditionalColor,
  numberToColorWihoutBait,
} from "@/utils/number-to-color";

import BetListItem from "./bet-list-item";
import { getMultiplierColor } from "./helpers/bet-container-utils";
import { getBetsWithColor } from "./helpers/utils";

interface IColorsThatPlayed {
  color: RouletteColorsEnum;
  amount: number;
}

const tileImages = {
  [RouletteColorsEnum.RED]: [
    "/assets/spin_tiles/T.webp",
    "/assets/spin_tiles/T_Bait.webp",
  ],
  [RouletteColorsEnum.BLACK]: [
    "/assets/spin_tiles/CT.webp",
    "/assets/spin_tiles/CT_Bait.webp",
  ],
  [RouletteColorsEnum.GOLD]: ["/assets/spin_tiles/Gold.webp"],
  [RouletteColorsEnum.BAIT]: [
    "/assets/spin_tiles/T_Bait.webp",
    "/assets/spin_tiles/CT_Bait.webp",
  ],
};

const decorationConfig = {
  [RouletteColorsEnum.BLACK]: {
    image: "/assets/summer/fish.webp",
    alt: "Summer fish icon",
    position: "-left-3 -top-3",
    width: 32,
    height: 24,
  },
  [RouletteColorsEnum.BAIT]: {
    image: "/assets/summer/beach-umbrella.webp",
    alt: "Beach umbrella icon",
    position: "right-1 -top-6",
    width: 32,
    height: 24,
  },
  [RouletteColorsEnum.GOLD]: {
    image: "/assets/summer/ice-cream.webp",
    alt: "Ice cream icon",
    position: "right-1 -top-5",
    width: 32,
    height: 24,
  },
  [RouletteColorsEnum.RED]: {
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
  round: RouletteRound;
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

    setWinningColor(numberToColorWihoutBait(round.result).toUpperCase());
    setAdditionalWinningColor(getBaitAdditionalColor(round.result) || "");
  }, [round]);

  const handlePlaceBet = (amount: number, color: RouletteColorsEnum) => {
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

    if (round.state === RouletteStatesEnum.FINISHED) {
      setTimeout(() => {
        setColorsThatPlayed([]);
      }, 2500);
      return;
    } else {
      setColorsThatPlayed([]);
    }

    Object.values(RouletteColorsEnum).forEach((color) => {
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
        {Object.values(RouletteColorsEnum).map((color, index) => {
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
                  `relative !opacity-100 !shadow-none overflow-hidden z-10 flex  w-full transition-all duration-200
                  items-center justify-between rounded-lg px-4 sm:h-[160px] h-[160px] md:h-[96px] lg:h-[60px] md:flex-row flex-col  md:py-0 py-4 md:w-full group`,
                  colorToClassName(
                    color.toLowerCase() as "red" | "black" | "gold" | "bait",
                  ),
                  colorsThatPlayed.some((bet) => bet.color === color) &&
                    colorToPlayedClassName(
                      color.toLowerCase() as "red" | "black" | "gold" | "bait",
                    ),
                )}
                disabled={round.state !== RouletteStatesEnum.PREPARATION}
                requiresAuth
              >
                <div className="flex size-full flex-col items-center justify-center lg:flex-row lg:justify-between">
                  <div className="flex w-auto flex-col items-center gap-4 text-base md:flex-row lg:mt-0 ">
                    <div className="inline-flex items-center">
                      {tileImages[color].map((tileImage, idx) => (
                        <Image
                          key={`tile-${color}-${idx}`}
                          className={cn(
                            "relative z-0 size-8",
                            color,
                            idx !== 0 &&
                              "-ml-2 rounded-[18px] size-[36px] z-10",
                            idx !== 0 &&
                              colorToTileImageBorderClassName(
                                color.toLowerCase() as
                                  | "red"
                                  | "black"
                                  | "gold"
                                  | "bait",
                              ),
                          )}
                          width={32}
                          height={32}
                          src={tileImage}
                          alt={`${color} tile`}
                          draggable={false}
                          unoptimized
                          priority
                        />
                      ))}
                    </div>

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
                          <Trans id="spin.colors.play">PLAY </Trans>
                          <span>
                            {
                              rouletteColors[
                                color.toUpperCase() as RouletteColorsEnum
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
              <div className="mt-3 flex w-full justify-center">
                <BetListItem
                  key={color}
                  color={color}
                  round={round}
                  isWinning={
                    winningColor === color ||
                    (!!additionalWinningColor &&
                      color === RouletteColorsEnum.BAIT)
                  }
                  index={index}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export { BetContainer };
