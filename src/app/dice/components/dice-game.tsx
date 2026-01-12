import { Input } from "@/components/ui/input";
import Dice from "@/icons/dice.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";
import Image from "next/image";
import { useState } from "react";
const PreviousResultsItem = ({
  variant,
  result,
}: {
  variant: "win" | "lose";
  result: number;
}) => {
  return (
    <div
      className={cn(
        "px-3 py-1 rounded-lg w-14 h-6 font-semibold text-xs flex items-center justify-center",
        variant === "win"
          ? "bg-green-5/10 text-green-5"
          : "bg-[#D33F44]/10 text-[#D33F44]",
      )}
    >
      {result}
    </div>
  );
};

const DummyPreviousResults = [
  { variant: "win", result: 56.23 },
  { variant: "lose", result: 23.15 },
  { variant: "win", result: 78.9 },
  { variant: "win", result: 12.34 },
  { variant: "lose", result: 34.56 },
  { variant: "win", result: 67.89 },
  { variant: "win", result: 56.78 },
  { variant: "lose", result: 23.45 },
  { variant: "win", result: 78.91 },
  { variant: "win", result: 12.34 },
  { variant: "lose", result: 34.56 },
  { variant: "win", result: 67.89 },
  { variant: "win", result: 78.91 },
  { variant: "win", result: 12.34 },
  { variant: "lose", result: 34.56 },
  { variant: "win", result: 67.89 },
];

const DiceGame = ({
  percentage,
  setPercentage,
  winChance,
  setWinChance,
  multiplier,
  setMultiplier,
  onRoll,
}: {
  percentage: number;
  setPercentage: (value: number) => void;
  winChance: number;
  setWinChance: (value: number) => void;
  multiplier: number;
  setMultiplier: (value: number) => void;
  onRoll?: (rollType: "over" | "under") => void;
}) => {
  return (
    <div className="relative w-full bg-[#11141A] rounded-l-xl flex flex-col justify-between overflow-hidden">
      <div className="absolute size-full left-0 top-0">
        <Image
          src={"/assets/dice/board-bg.png"}
          alt="Dice Board Background"
          className="w-full h-full object-cover"
          width={0}
          height={0}
        />
      </div>
      <div className="flex items-center gap-2 overflow-hidden p-4 max-w-full">
        {DummyPreviousResults.map((item, index) => (
          <PreviousResultsItem
            key={index}
            variant={item.variant as "win" | "lose"}
            result={item.result}
          />
        ))}
      </div>

      {/* Main Dice Game Area */}
      <div className="relative flex-1 flex flex-col items-center justify-center z-10 px-4">
        <div className="w-full">
          <div className="relative h-16 bg-themeC-4 rounded-lg px-3">
            <div className="flex items-center justify-center h-full">
              <div
                className="rounded-l-2xl h-2.5 bg-green-5"
                style={{ width: `${winChance}%` }}
              />

              <div
                className="rounded-r-2xl h-2.5 bg-[#451212]"
                style={{ width: `${100 - winChance}%` }}
              />
            </div>

            <input
              type="range"
              min="1"
              max="99"
              step="0.01"
              value={percentage}
              onChange={(e) => {
                const value = parseFloat(e.target.value);
                setPercentage(value);
                setWinChance(value);
                setMultiplier(99 / value);
              }}
              className="absolute top-0 left-0 w-full h-full appearance-none bg-transparent cursor-pointer z-10"
              style={{
                background: "transparent",
              }}
            />

            {/* Current Position Indicator */}
            <div
              className="absolute top-1/2 z-50 -translate-y-1/2 rounded-lg size-9 flex items-center justify-center rotate-45 bg-[#444E56] border-2 border-light-1/10 pointer-events-none"
              style={{
                left: `calc(${percentage}% - 18px)`,
                boxShadow:
                  "inset 0px -9.64286px 9.64286px rgba(255, 255, 255, 0.15), inset 0px 9.64286px 9.64286px rgba(0, 0, 0, 0.15)",
              }}
            >
              <Dice className="size-6 text-[#929EB7] rotate-45" />
            </div>

            {/* Scale Markers */}
            <div className="absolute -top-8 left-0 w-full flex justify-between px-3 text-xs text-gray-500 pointer-events-none">
              <span>0</span>
              <span>25</span>
              <span>50</span>
              <span>75</span>
              <span>100</span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex w-full justify-between gap-2.5">
        <div className="flex gap-6 w-full">
          <div>
            <div className="text-xs text-gray-400 mb-1">Payout</div>
            <div className="flex items-center gap-1">
              <Input
                type="number"
                step="0.01"
                min="1.01"
                max="99"
                defaultValue={multiplier.toFixed(4)}
                onBlur={(e) => {
                  const newMultiplier = parseFloat(e.target.value);
                  if (newMultiplier >= 1.01 && newMultiplier <= 99) {
                    setMultiplier(newMultiplier);
                    const newWinChance = 99 / newMultiplier;
                    setWinChance(newWinChance);
                    setPercentage(newWinChance);
                  }
                }}
                variant="transparent"
                className="text-lg font-bold text-white border-b border-white/20 focus-visible:border-white/60 w-24 h-8 px-2"
              />
              <span className="text-lg font-bold text-white">x</span>
            </div>
          </div>
          <div className="w-full flex-col bg-themeC-3 flex">
            <div className="text-xs text-gray-400 mb-1">Win Chance</div>
            <div className="flex items-center gap-1">
              <Input
                type="number"
                step="0.01"
                min="1"
                max="99"
                value={winChance.toFixed(2)}
                onBlur={(e) => {
                  const newWinChance = parseFloat(e.target.value);
                  if (newWinChance >= 1 && newWinChance <= 99) {
                    setWinChance(newWinChance);
                    setPercentage(newWinChance);
                    setMultiplier(99 / newWinChance);
                  }
                }}
                variant="transparent"
                className="text-lg w-20 h-8 px-2"
              />
              <span className="text-lg font-bold text-green-5">%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiceGame;
