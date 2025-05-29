"use client";

import { useMutation } from "@tanstack/react-query";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { rouletteColors } from "@/app/spin/constants/colors";
import type { IRouletteRound } from "@/app/spin/constants/types";
import { ERouletteColors } from "@/app/spin/constants/types";
import { BetAnimatedNumber } from "@/components/bet-animated-number";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { GameType } from "@/features/site/types";
import { placeBet as placeRouletteBet } from "@/features/spin/domains";
import { ERouletteStates } from "@/features/spin/types";
import Coin from "@/icons/coin.svg";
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
    onSuccess: (res) => {
      if (res.success) {
        trackBet(
          res.data.transactionId,
          houseEdge.ROULETTE,
          GameType.ROULETTE,
          res.data.totalCost,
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
    <div className="mt-8 flex w-full flex-col gap-3 max-md:mt-3">
      <div className="grid grid-cols-4 gap-8 max-md:justify-between max-md:gap-2">
        {Object.values(ERouletteColors).map((color) => {
          return (
            <div
              key={`bet-container-${color}`}
              className="flex flex-col items-center"
            >
              <Button
                onClick={() => handlePlaceBet(localBetAmount, color)}
                className={cn(
                  "relative !shadow-none overflow-hidden z-0 flex h-[60px] w-full items-center justify-between rounded-lg px-4 max-md:h-[160px] max-md:flex-col max-md:py-4 md:w-full ",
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
                <div className="flex size-full items-center justify-between max-md:flex-col">
                  <div className="flex items-center gap-4 text-base max-md:w-auto max-md:flex-col max-md:items-center">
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
                      // className="z-10 max-md:mb-1"
                    />
                    <span className="truncate text-sm text-white/60">
                      {colorsThatPlayed.some((bet) => bet.color === color) ? (
                        <div className="flex items-center gap-4 max-md:flex-col">
                          <div className="flex items-center gap-1 max-md:flex-col">
                            <span className="text-white/50">BET</span>
                            <span className="text-white/50">PLACED</span>
                          </div>
                        </div>
                      ) : (
                        <span className="text-white/50 max-md:flex max-md:flex-col max-md:items-center">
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

                  <div className="flex items-center gap-4 max-md:flex-col">
                    {colorsThatPlayed.some((bet) => bet.color === color) && (
                      <div className="flex items-center gap-1">
                        <Coin />
                        <span className="text-sm text-white">
                          <BetAnimatedNumber
                            value={
                              colorsThatPlayed.find(
                                (bet) => bet.color === color,
                              )?.amount || 0
                            }
                          />
                        </span>
                      </div>
                    )}
                    <div
                      className={cn(
                        "text-right text-sm font-semibold max-md:w-auto max-md:pr-0 max-md:text-center",
                        getMultiplierColor(color),
                        colorsThatPlayed.some((bet) => bet.color === color) &&
                          "max-md:hidden",
                      )}
                    >
                      X{rouletteColors[color].multiplier}
                    </div>
                  </div>
                </div>
              </Button>
              <div className="mt-3 hidden w-full justify-center sm:flex">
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

      <div className="flex gap-px sm:hidden">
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
