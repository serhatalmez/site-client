"use client";

import { useMutation } from "@tanstack/react-query";
import Image from "next/image";
import { useEffect, useState } from "react";

import { rouletteColors } from "@/app/spin/constants/colors";
import type { IRouletteRound } from "@/app/spin/constants/types";
import { ERouletteColors, ERouletteStates } from "@/app/spin/constants/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ButtonContexts, ButtonTypes } from "@/types/google";
import { trackButtonClick } from "@/utils/google";
import { colorToClassName, numberToColor } from "@/utils/number-to-color";
import { settings } from "@/utils/settings";

import { placeBet as placeRouletteBet } from "../api/domains";
import DesktopBetListItem from "./desktop-bet-container";
import {
  getBlurColor,
  getMultiplierColor,
  getTextColorForColor,
  getTextForColor,
} from "./helpers/bet-container-utils";
import MobileBetListItem from "./mobile-bet-item";

const BetContainer = ({
  localBetAmount,
  round,
}: {
  localBetAmount: number;
  round: IRouletteRound;
}) => {
  const { mutate: placeBet } = useMutation({
    mutationFn: placeRouletteBet,
  });

  const [winningColor, setWinningColor] = useState<string>("");

  useEffect(() => {
    if (!round.result) return;

    setWinningColor(numberToColor(round.result).toUpperCase());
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

  return (
    <div className="mt-16 flex w-full flex-col gap-3 max-md:mt-3">
      <div className="grid grid-cols-4 gap-8 max-md:justify-between max-md:gap-2">
        {Object.values(ERouletteColors).map((color) => {
          return (
            <div
              key={`bet-container-${color}`}
              className="margin-0 flex flex-col items-center"
            >
              <Button
                onClick={() => handlePlaceBet(localBetAmount, color)}
                // onClick={() => { console.log("click") }}
                className={cn(
                  "relative overflow-hidden z-0 flex h-[60px] w-full items-center justify-between rounded-[4px] px-4 max-md:h-[120px] max-md:flex-col max-md:py-4 md:w-full",
                  colorToClassName(
                    color.toLowerCase() as "red" | "black" | "gold",
                  ),
                )}
                disabled={round.state !== ERouletteStates.PREPARATION}
                requiresAuth
              >
                <div
                  className={cn(
                    "absolute -left-2 -top-2 h-8 w-1/2 blur-[15px] opacity-50",
                    getBlurColor(color),
                  )}
                />
                <div
                  className={cn(
                    "absolute -right-2 -bottom-2 h-8 w-1/2 blur-[15px] opacity-50",
                    getBlurColor(color),
                  )}
                />
                <div className="flex size-full items-center justify-between max-md:flex-col max-md:justify-center">
                  <div className="flex items-center gap-4 text-base max-md:w-auto max-md:flex-col max-md:items-center max-md:pl-0 max-md:pt-4">
                    <Image
                      width={32}
                      height={32}
                      src={
                        settings.eventMode === "xmas"
                          ? `https://cdn.csgold.bet/assets/v2/roulette/xmas/${color.toLowerCase()}.svg`
                          : `https://cdn.csgold.bet/assets/v2/roulette/v2.2/${color.toLowerCase()}-counter.svg`
                      }
                      alt={`${color} icon`}
                      style={{ width: 32, height: 32 }}
                      // className="z-10 max-md:mb-1"
                    />
                    <span
                      className={cn(
                        "text-sm truncate",
                        getTextColorForColor(color),
                      )}
                    >
                      <span className="hidden lg:inline">
                        {getTextForColor(color)}
                      </span>
                    </span>
                  </div>

                  <div
                    className={cn(
                      "text-right text-sm font-semibold max-md:w-auto max-md:pr-0 max-md:text-center",
                      getMultiplierColor(color),
                    )}
                  >
                    Win x{rouletteColors[color].multiplier}
                  </div>
                </div>
              </Button>
              <div className="hidden w-full justify-center sm:flex">
                <DesktopBetListItem
                  key={color}
                  color={color}
                  round={round}
                  winningColor={winningColor}
                />
              </div>
            </div>
          );
        })}

        {/* {Object.values(ERouletteColors).map((color) => {
          return (
            <DesktopBetListItem
              key={color}
              color={color}
              round={round}
              winningColor={winningColor}
            />
          );
        })} */}
      </div>

      <div className="sm:hidden">
        {Object.values(ERouletteColors).map((color) => {
          return (
            <MobileBetListItem
              key={color}
              color={color}
              round={round}
              winningColor={winningColor}
            />
          );
        })}
      </div>
    </div>
  );
};

export { BetContainer };
