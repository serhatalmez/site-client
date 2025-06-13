import React from "react";

import CoinIcon from "@/icons/coin.svg";

interface MinesBetButtonProps {
  isActiveGame: boolean;
  currentCashoutMultiplier: number;
  currentCashoutAmount: number;
}

export default function MinesCashoutDisplay({
  isActiveGame,
  currentCashoutMultiplier = -1,
  currentCashoutAmount = -1,
}: MinesBetButtonProps) {
  if (
    !isActiveGame ||
    currentCashoutMultiplier <= 0 ||
    currentCashoutAmount <= 0
  ) {
    return null;
  }

  const realAmount = currentCashoutAmount * currentCashoutMultiplier;

  return (
    <div className=" flex w-full items-center justify-center gap-2.5">
      <p className="text-[1rem] font-bold text-green-1">
        {currentCashoutMultiplier.toFixed(2)} x
      </p>

      <span className="flex items-center">
        <CoinIcon className="mx-1 size-4" />
        <p className="text-[1rem] font-bold text-white">
          {realAmount.toFixed(2)}
        </p>
      </span>
    </div>
  );
}
