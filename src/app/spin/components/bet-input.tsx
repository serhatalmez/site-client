"use client";

import { BetInput as BetInputInside } from "@/components/bet-input";
import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";
import { useAppStore } from "@/features/app/store";

const BetInput = () => {
  const { betAmount, setBetAmount } = useRouletteContext();
  const { serverInfo } = useAppStore();
  return (
    <div className="mt-12 w-full max-md:mt-2">
      <BetInputInside
        betAmount={betAmount}
        onBetAmountChange={setBetAmount}
        onlyClear={false}
        inputClassName="w-full"
        type="label"
        maxAmount={serverInfo?.maxBet.ROULETTE["RED/BLACK"]}
        minAmount={serverInfo?.minBet.ROULETTE}
      />
    </div>
  );
};

export { BetInput };
