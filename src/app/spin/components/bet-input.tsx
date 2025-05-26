"use client";

import { useEffect, useState } from "react";

import { BetInput as BetInputInside } from "@/components/bet-input";
import { useAppStore } from "@/features/app/store";

const BetInput = ({
  localBetAmount,
  setLocalBetAmount,
}: {
  localBetAmount: number;
  setLocalBetAmount: (amount: number) => void;
}) => {
  const [maxBet, setMaxBet] = useState(0);
  const [minBet, setMinBet] = useState(0);
  const { serverInfo } = useAppStore();

  useEffect(() => {
    if (!serverInfo) {
      return;
    }

    setMaxBet(serverInfo.maxBet.ROULETTE["BLACK"]);
    setMinBet(serverInfo.minBet.ROULETTE);
  }, [serverInfo]);

  return (
    <div className="mt-8 w-full transition-all lg:px-32">
      <BetInputInside
        betAmount={localBetAmount}
        onBetAmountChange={setLocalBetAmount}
        onlyClear={false}
        inputClassName="w-full"
        type="no-label"
        maxAmount={maxBet}
        minAmount={minBet}
      />
    </div>
  );
};

export { BetInput };
