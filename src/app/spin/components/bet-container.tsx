"use client";

import { Trans } from "@lingui/react/macro";
import { useMutation } from "@tanstack/react-query";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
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
  getBaitAdditionalColor,
  numberToColorWihoutBait,
} from "@/utils/number-to-color";

import { CoinDisplayer } from "@/components/coin-displayer";
import BetListItem from "./bet-list-item";
import { getMultiplierColor } from "./helpers/bet-container-utils";
import { getBetsWithColor } from "./helpers/utils";

interface IColorsThatPlayed {
  color: RouletteColorsEnum;
  amount: number;
}

const tileImages = {
  [RouletteColorsEnum.RED]: [
    "/assets/spin_tiles/T.png",
    "/assets/spin_tiles/T_Bait.png",
  ],
  [RouletteColorsEnum.BLACK]: [
    "/assets/spin_tiles/CT.png",
    "/assets/spin_tiles/CT_Bait.png",
  ],
  [RouletteColorsEnum.GOLD]: ["/assets/spin_tiles/Gold.png"],
  [RouletteColorsEnum.BAIT]: [
    "/assets/spin_tiles/T_Bait.png",
    "/assets/spin_tiles/CT_Bait.png",
  ],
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

  const winningColor = useMemo(() => {
    if (!round.result) return null;
    return numberToColorWihoutBait(round.result).toUpperCase();
  }, [round.result]);

  const additionalWinningColor = useMemo(() => {
    if (!round.result) return null;
    return getBaitAdditionalColor(round.result);
  }, [round.result]);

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

  const colorsThatPlayed = useMemo(() => {
    if (!me) return [];
    if (!round) return [];

    const colors = Object.values(RouletteColorsEnum);
    const playedColors: IColorsThatPlayed[] = [];
    colors.forEach((color) => {
      const allBets = getBetsWithColor(color, round);
      if (allBets.length > 0) {
        allBets.forEach((bet) => {
          if (bet.id === me?.id) {
            playedColors.push({
              color,
              amount: bet.amount,
            });
          }
        });
      }
    });
    return playedColors;
  }, [round, me]);

  return (
    <div className="mt-3 flex w-full flex-col gap-3 lg:mt-8">
      <div className="grid grid-cols-4 justify-normal gap-2">
        {Object.values(RouletteColorsEnum).map((color, index) => {
          return (
            <div
              key={`bet-container-${color}`}
              className="relative flex flex-col items-center"
            >
              <Button
                onClick={() => handlePlaceBet(localBetAmount, color)}
                className={cn(
                  `relative shadow-none! overflow-hidden z-10 flex h-[96px] lg:h-[62px] py-4 w-full transition-all duration-200 items-center justify-between rounded-lg p-4! md:flex-row flex-col group`,
                  colorToClassName(
                    color.toLowerCase() as "red" | "black" | "gold" | "bait",
                  ),
                  round.state === RouletteStatesEnum.FINISHED &&
                    winningColor === color &&
                    "disabled:!text-opacity-100 disabled:brightness-100!",

                  round.state === RouletteStatesEnum.FINISHED &&
                    additionalWinningColor === color &&
                    "disabled:!text-opacity-100 disabled:brightness-100!",
                )}
                data-placed={colorsThatPlayed.some(
                  (bet) => bet.color === color,
                )}
                disabled={round.state !== RouletteStatesEnum.PREPARATION}
              >
                <div className="flex size-full flex-col items-center justify-center max-lg:gap-2 lg:flex-row lg:justify-between">
                  <div className="flex w-auto flex-col items-center text-base lg:mt-0 lg:flex-row lg:gap-4 ">
                    <div className="inline-flex items-center">
                      {tileImages[color].map((tileImage, idx) => (
                        <Image
                          key={`tile-${color}-${idx}`}
                          className={cn(
                            "relative z-0 size-8",
                            color,
                            idx !== 0 && "-ml-2 rounded-full size-8 z-10",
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

                    <span className="text-sm font-semibold">
                      {colorsThatPlayed.some((bet) => bet.color === color) ? (
                        <span className="flex flex-col items-center gap-1 text-light-2">
                          BET PLACED
                        </span>
                      ) : (
                        <span className="font-semibold text-light-1">
                          <Trans id="spin.colors.bet">BET</Trans>{" "}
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

                  <div className="flex flex-col items-center lg:flex-row lg:gap-2">
                    {colorsThatPlayed.some((bet) => bet.color === color) && (
                      <CoinDisplayer
                        amount={
                          colorsThatPlayed.find((bet) => bet.color === color)
                            ?.amount || 0
                        }
                        animate
                        size={"sm"}
                      />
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
              <div className="mt-2 flex w-full justify-center">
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

