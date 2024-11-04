"use client";

import React from "react";

import {
  EPlinkoMode,
  multipliers,
} from "@/features/plinko/constants";
import { usePlinkoContext } from "@/contexts/PlinkoContext/PlinkoContext";
import { BetInput } from "@/components/BetInput";
import { Button } from "@/components/ui/button";
import { useAppContext } from "@/contexts/AppContext";
import { twMerge } from "tailwind-merge";
import { Slider } from "@/components/ui/slider"
import { RowCount } from "@/contexts/PlinkoContext/types";
import { Divider } from "@/components/ui/divider";
const Bets = ({ placeBet }: { placeBet: () => void }) => {
  const { betAmount, setBetAmount, rows, setRows, mode, setMode } =
    usePlinkoContext();
  const { isSiteLoading } = useAppContext();
  return (
    <div className="w-full flex flex-col bg-dark-secondary border border-gray-17 rounded-xl px-3 py-4 gap-4">
      <div className="w-full px-1">
        <Button
          onClick={placeBet}
          variant={isSiteLoading ? "skeleton" : "default"}
          size={"sm"}
          disabled={!betAmount || betAmount <= 0}
        >
          Place Bet
        </Button>
      </div>
      <div className="w-full flex items-center h-full relative gap-4">
        <BetInput
          className="w-full"
          betAmount={betAmount}
          onBetAmountChange={setBetAmount}
          type="label"
          maxAmount={3000 / multipliers[mode][rows][0]}
          disableExtraButtons
        />
        <div className="flex gap-1 items-end h-3/4 relative">
          <div className="absolute text-white -top-5 left-0 text-xs">Risk</div>
          {Object.values(EPlinkoMode).map((m) => (
            <Button
              key={m}
              onClick={() => setMode(m)}
              size={"md"}
              className={twMerge("text-white border border-gray-b", mode !== m && "bg-dark-secondary")}
              variant={isSiteLoading ? "skeleton" : mode === m ? "secondary" : "outline"}
            >
              {m.charAt(0) + m.slice(1).toLowerCase()}
            </Button>
          ))}
        </div>
        <div className="w-1/2 relative h-3/4 flex items-center">
          <div className="absolute text-white -top-5 left-0 text-xs flex gap-2">
            <span>Rows</span>
            <Divider
              size={"one"}
              className="h-1/2"
            />
            <span className="text-primary">{rows}</span>
          </div>
          <Slider
            min={8}
            max={16}
            step={2}
            defaultValue={[rows]}
            onValueChange={(value) => setRows(value[0] as RowCount)}
          />
        </div>
      </div>

    </div>
  );
};

export { Bets };
