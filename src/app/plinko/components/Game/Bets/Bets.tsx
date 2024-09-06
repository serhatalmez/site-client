"use client";

import React, { useEffect, useState } from "react";
import { BetInput } from "@/components/BetInput";
import { Button } from "@/components/Button";

import { EPlinkoMode, PlinkoRows } from "@/features/plinko/constants";

import "@/app/plinko/components/Game/Bets/Bets.scss";
import { DropDown } from "@/components/DropDown";

const Bets: React.FC<{
  placeBet: (betAmount: number) => void;
  toggleMode: (mode: EPlinkoMode) => void;
  toggleRows: (rows: number) => void;
  mode?: string;
  rows?: number;
}> = ({ placeBet, toggleMode, toggleRows, rows, mode }) => {
  const [betAmount, setBetAmount] = useState<number>(0);

  const onPlaceBet = () => {
    placeBet(betAmount);
  };

  return (
    <div className="scoped-class-plinko-bets">
      <div className="scoped-class-plinko-bets-top">
        <BetInput
          betAmount={betAmount}
          onBetAmountChange={setBetAmount}
          type="label"
          disableExtraButtons={true}
          plinkoButtons={true}
        />
        <DropDown
          options={PlinkoRows}
          placeholder="Rows"
          onOptionSelected={(rows) => toggleRows(rows)} // New prop to handle selection
        >
          {rows}
        </DropDown>
        <DropDown
          options={Object.values(EPlinkoMode)}
          placeholder="Mode"
          onOptionSelected={(mode) => toggleMode(mode)} // New prop to handle selection
        >
          {mode}
        </DropDown>
      </div>
      <div className="scoped-class-plinko-bets-bottom">
        <Button onClick={onPlaceBet} type="roulette-black">
          PLACE BET
        </Button>
      </div>
    </div>
  );
};

export { Bets };
