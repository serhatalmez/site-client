"use client";
import { useState } from "react";

import type { IRouletteRound } from "@/app/spin/constants/types";

import { BetContainer } from "./bet-container";
import { BetInput } from "./bet-input";

export const BetComponent = ({ round }: { round: IRouletteRound }) => {
  const [localBetAmount, setLocalBetAmount] = useState<number>(0);

  return (
    <div className="w-full">
      <BetInput
        localBetAmount={localBetAmount}
        setLocalBetAmount={setLocalBetAmount}
      />

      <BetContainer localBetAmount={localBetAmount} round={round} />
    </div>
  );
};
