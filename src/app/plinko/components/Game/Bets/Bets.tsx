"use client";

import React, { useState } from "react";
import { BetInput } from "@/components/BetInput";
import { Button } from "@/components/Button";

import "@/app/plinko/components/Game/Bets/Bets.scss";
import { DropDown } from "@/components/DropDown";

const Bets: React.FC<{
  placeBet: () => void;
  toggleMode: (mode: string) => void;
  toggleRows: (rows: number) => void;
  mode?: string;
  rows?: number;
}> = ({ placeBet, toggleMode, toggleRows, rows, mode }) => {
  const [betAmount, setBetAmount] = useState<number>(0);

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
          options={[8, 10, 12, 14, 16]}
          placeholder="Rows"
          onOptionSelected={(rows) => toggleRows(rows)} // New prop to handle selection
        >{rows}</DropDown>
        <DropDown
          options={["normal", "fiftyfifty", "cursed"]}
          placeholder="Mode"
          onOptionSelected={(mode) => toggleMode(mode)} // New prop to handle selection
        >{mode}</DropDown>
      </div>
      <div className="scoped-class-plinko-bets-bottom">
        <Button onClick={placeBet} type="roulette-black">
          PLACE BET
        </Button>
      </div>
    </div>
  );
};

export { Bets };
