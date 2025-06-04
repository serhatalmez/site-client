import React from "react";

import { Button } from "@/components/ui/button";
import CoinIcon from "@/icons/coin.svg";
interface MinesBetButtonProps {
  handleClick: (isCashout: boolean) => void;
  isActiveGame: boolean;
  currentCashoutMultiplier: number;
  currentCashoutAmount: number;
}

export default function MinesBetButton({
  handleClick,
  isActiveGame,
  currentCashoutMultiplier = -1,
  currentCashoutAmount = -1,
}: MinesBetButtonProps) {
  return (
    <div className="w-full text-center">
      <Button
        variant={isActiveGame ? "green" : "default"}
        size="sm-icon"
        className="h-[42px] w-full rounded-lg"
        onClick={() => handleClick(isActiveGame)}
      >
        {isActiveGame ? "Cashout" : "Place Bet"}
      </Button>

      {isActiveGame && (
        <div className="mt-2 flex w-full items-center justify-center gap-2.5">
          <p className="text-[1rem] font-bold text-green-1">
            {currentCashoutMultiplier.toFixed(2)} x
          </p>

          <span className="flex items-center">
            <CoinIcon className="mx-1 size-4" />
            <p className="text-[1rem] font-bold text-white">
              {currentCashoutAmount.toFixed(2)}
            </p>
          </span>
        </div>
      )}
    </div>
  );
}
