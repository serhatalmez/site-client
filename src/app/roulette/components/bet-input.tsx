"use client";

import { BetInput as BetInputInside } from "@/components/BetInput";
import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";

const BetInput = () => {
  const { betAmount, setBetAmount } = useRouletteContext();

  return (
    <div className="mt-12 px-48">
      <BetInputInside
        betAmount={betAmount}
        onBetAmountChange={setBetAmount}
        onlyClear={false}
        type="inside_label"
        maxAmount={1000}
      />
    </div>
  );
};

export { BetInput };
