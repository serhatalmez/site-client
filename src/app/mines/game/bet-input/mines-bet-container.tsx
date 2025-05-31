"use client";
import { BetInput } from "@/components/bet-input";
import React, { useState } from "react";
import MinesAmountInput from "./mines-amount-input";

function MinesBetContainer() {
  const [localBetAmount, setLocalBetAmount] = useState<number>(0);
  const [minesAmount, setMinesAmount] = useState<number>(0);

  const maxBet = 1000;
  const minBet = 0.01;

  return (
    <div className="relative flex w-[472px] h-[340px] gap-3 bg-transparent  flex-col items-start justify-start">
      <p className="relative ml-1 w-full flex text-sm text-light-2 justify-start ">
        Bet Amout
      </p>
      <BetInput
        betAmount={localBetAmount}
        onBetAmountChange={setLocalBetAmount}
        type="mines"
        maxAmount={maxBet}
        minAmount={minBet}
        inputClassName="w-full bg-dark-4 flex items-center justify-center rounded-lg"
      />
      <MinesAmountInput
        amount={minesAmount}
        updateAmount={setMinesAmount}
      />
    </div>
  );
}
export default MinesBetContainer;
