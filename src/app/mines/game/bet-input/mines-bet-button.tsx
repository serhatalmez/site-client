import React from "react";

import { Button } from "@/components/ui/button";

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
    </div>
  );
}
