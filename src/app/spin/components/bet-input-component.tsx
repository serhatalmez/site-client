"use client";
import { useState } from "react";

import type { RouletteRound } from "@/features/spin/types";

import { BetContainer } from "./bet-container";
import { BetInput } from "./bet-input";

export const BetComponent = ({ round }: { round: RouletteRound }) => {
  const [localBetAmount, setLocalBetAmount] = useState<number>(0);

  return (
    <div className="w-full z-10">
      <BetInput
        localBetAmount={localBetAmount}
        setLocalBetAmount={setLocalBetAmount}
      />

      <BetContainer localBetAmount={localBetAmount} round={round} />
    </div>
  );
};
