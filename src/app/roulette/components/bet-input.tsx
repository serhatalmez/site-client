"use client";

import { BetInput as BetInputInside } from "@/components/BetInput";
import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";

const BetInput = () => {
  const { betAmount, setBetAmount } = useRouletteContext();

  return (
    <div className="w-full mt-12 max-md:mt-2">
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
