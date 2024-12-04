"use client";

import { BetInput as BetInputInside } from "@/components/bet-input";
import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";

const BetInput = () => {
  const { betAmount, setBetAmount } = useRouletteContext();

  return (
    <div className="mt-12 w-full max-md:mt-2">
      <BetInputInside
        betAmount={betAmount}
        onBetAmountChange={setBetAmount}
        onlyClear={false}
        inputClassName="w-full"
        type="label"
        maxAmount={1000}
      />
    </div>
  );
};

export { BetInput };
