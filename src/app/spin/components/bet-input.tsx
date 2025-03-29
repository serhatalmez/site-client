"use client";

import { useEffect, useState } from "react";

import { BetInput as BetInputInside } from "@/components/bet-input";
import { useAppStore } from "@/features/app/store";
// import { placeBet as placeRouletteBet } from "@/features/roulette/domains";
// import { ERouletteColors } from "@/contexts/RouletteContext/types";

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
    // console.log("serverInfo", serverInfo);
    setMaxBet(serverInfo.maxBet.ROULETTE["RED/BLACK"]);
    setMinBet(serverInfo.minBet.ROULETTE);
  }, [serverInfo]);

  // if (typeof window !== "undefined") {
  //   window.handlePlaceSPINBet = (color: ERouletteColors) => {
  //     placeRouletteBet(localBetAmount, color);
  //   };
  // }

  return (
    <div className="mt-2 w-full transition-all md:mt-12">
      <BetInputInside
        betAmount={localBetAmount}
        onBetAmountChange={setLocalBetAmount}
        onlyClear={false}
        inputClassName="w-full"
        type="label"
        maxAmount={maxBet}
        minAmount={minBet}
      />
    </div>
  );
};

export { BetInput };
