"use client";

import React, { useEffect, useState } from "react";
import { BetInput } from "@/components/BetInput";
import { Button } from "@/components/Button";

import {
  EPlinkoMode,
  PlinkoRows,
  multipliers,
} from "@/features/plinko/constants";

import "@/app/plinko/components/Game/Bets/Bets.scss";
import { DropDown } from "@/components/DropDown";
import { usePlinkoContext } from "@/contexts/PlinkoContext/PlinkoContext";

const Bets = ({ placeBet }: { placeBet: () => void }) => {
  const { betAmount, setBetAmount, rows, setRows, mode, setMode } =
    usePlinkoContext();

  return (
    <div className="scoped-class-plinko-bets">
      <div className="scoped-class-plinko-bets-top">
        <BetInput
          betAmount={betAmount}
          onBetAmountChange={setBetAmount}
          type="label"
          maxAmount={3000 / multipliers[mode][rows][0]}
          disableExtraButtons={true}
          // plinkoButtons={true}
        />
        <div className="row-mode">
          {/* <DropDown
            options={PlinkoRows}
            placeholder="Rows"
            onOptionSelected={(rows) => setRows(rows)} // New prop to handle selection
          >
            {rows}
          </DropDown> */}
          <DropDown
            options={Object.values(EPlinkoMode)}
            placeholder="Risk"
            onOptionSelected={(mode) => setMode(mode)} // New prop to handle selection
          >
            {mode}
          </DropDown>
        </div>
      </div>
      <div className="scoped-class-plinko-bets-bottom">
        <Button
          onClick={placeBet}
          type="plinko-black"
          disabled={!betAmount || betAmount <= 0}
        >
          PLACE BET
        </Button>
      </div>
    </div>
  );
};

export { Bets };
