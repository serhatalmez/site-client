import Image from "next/image";

import { Input } from "@/components/ui/input";
import { SOUND_KEYS } from "@/features/app/constants/sounds";
import { DiceGameData, RollType } from "@/features/dice/types";
import { soundManager } from "@/features/sound/sound-manager";
import XMarkFull from "@/icons/XmarkFull.svg";
import Dice from "@/icons/dice.svg";
import DownArrow from "@/icons/down_arrow.svg";
import Percentage from "@/icons/percentage.svg";
import Triangle from "@/icons/triangle.svg";
import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";
import toast from "react-hot-toast";
import DiceResultItem from "./dice-result-item";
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
  multiplier,
  setMultiplier,
  roll,
  setRoll,
  gameData,
}: {
  percentage: number;
  setPercentage: (value: number) => void;
  multiplier: number;
  setMultiplier: (value: number) => void;
  roll: RollType;
  setRoll: (value: RollType) => void;
  gameData: DiceGameData;
}) => {
  const multiplierRef = useRef<HTMLInputElement>(null);
  const winChanceRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (multiplierRef.current) {
      multiplierRef.current.value = multiplier.toFixed(2);
    }
  }, [multiplier, roll]);

  useEffect(() => {
    if (winChanceRef.current) {
      winChanceRef.current.value = percentage.toFixed(2);
    }
  }, [percentage, roll]);

  const handlePercentageChange = (value: number) => {
    setPercentage(value);
    setMultiplier(99 / value);
  };

  return (
    <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-l-xl md:p-6 pr-0 bg-[#11141A]">
      <div className="absolute left-0 top-0 size-full">
        <Image
          src={"/assets/dice/board-bg.png"}
          alt="Dice Board Background"
          className="size-full object-cover"
          width={0}
          height={0}
        />
      </div>
      <div className="flex max-w-full items-center gap-2 overflow-hidden">
        {DummyPreviousResults.map((item, index) => (
          <PreviousResultsItem
            key={index}
            variant={item.variant as "win" | "lose"}
            result={item.result}
          />
        ))}
      </div>

      {/* Main Dice Game Area */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center md:!pr-6">
        <div className="w-full">
          <div className="bg-dark-6 border border-[#262A2F] relative h-16 rounded-3xl px-4">
            <div className="flex h-full items-center justify-center">
              <div
                className={cn(
                  "h-2.5 rounded-l-2xl",
                  roll === "over" ? "bg-[#451212]" : "bg-green-5",
                )}
                style={{
                  width: `${roll === "over" ? 100 - percentage : percentage}%`,
                }}
              />

              <div
                className={cn(
                  "h-2.5 rounded-r-2xl",
                  roll === "over" ? "bg-green-5" : "bg-[#451212]",
                )}
                style={{
                  width: `${roll === "over" ? percentage : 100 - percentage}%`,
                }}
              />
            </div>

            <input
              type="range"
              min="1"
              max="99"
              step="0.01"
              value={roll === "over" ? 100 - percentage : percentage}
              onChange={(e) => {
                const value = parseFloat(e.target.value);
                soundManager.play(SOUND_KEYS.DICE_SLIDER_TICK);
                if (roll === "over") {
                  setPercentage(100 - value);
                  setMultiplier(99 / (100 - value));
                } else {
                  setPercentage(value);
                  setMultiplier(99 / value);
                }
              }}
              className="absolute left-0 top-0 z-20 size-full cursor-grab appearance-none bg-transparent"
              style={{
                background: "transparent",
              }}
            />

            <DiceResultItem
              resultType={
                gameData.gameState === "rolling"
                  ? "rolling"
                  : gameData.result?.win
                    ? "win"
                    : "lose"
              }
              show={gameData.showDice}
              rolled={parseFloat((gameData.result?.rng ?? 0).toFixed(2))}
            />

            <div
              className="pointer-events-none absolute top-1/2 z-50 flex size-9 -translate-y-1/2 rotate-45 items-center justify-center rounded-lg border-2 border-light-1/10 bg-[#444E56]"
              style={{
                left: `calc(${roll === "over" ? 100 - percentage : percentage}% - 18px)`,
                boxShadow:
                  "inset 0px -9.64286px 9.64286px rgba(255, 255, 255, 0.15), inset 0px 9.64286px 9.64286px rgba(0, 0, 0, 0.15)",
              }}
            >
              <Dice className="size-6 rotate-45 text-[#929EB7]" />
            </div>

            <div className="absolute -top-[26px] left-0 flex w-full justify-between px-5 text-xs font-medium text-light-3">
              <div
                className="flex flex-col justify-between items-center h-[26px] cursor-pointer"
                onClick={() => handlePercentageChange(1)}
              >
                <span>0</span>
                <Triangle className="w-2 h-1.5 text-[#262A2F]" />
              </div>
              <div
                className="flex flex-col justify-between items-center h-[26px] cursor-pointer"
                onClick={() => handlePercentageChange(25)}
              >
                <span>25</span>
                <Triangle className="w-2 h-1.5 text-[#262A2F]" />
              </div>
              <div
                className="flex flex-col justify-between items-center h-[26px] cursor-pointer"
                onClick={() => handlePercentageChange(50)}
              >
                <span>50</span>
                <Triangle className="w-2 h-1.5 text-[#262A2F]" />
              </div>
              <div
                className="flex flex-col justify-between items-center h-[26px] cursor-pointer"
                onClick={() => handlePercentageChange(75)}
              >
                <span>75</span>
                <Triangle className="w-2 h-1.5 text-[#262A2F]" />
              </div>
              <div
                className="flex flex-col justify-between items-center h-[26px] cursor-pointer"
                onClick={() => handlePercentageChange(99)}
              >
                <span>99</span>
                <Triangle className="w-2 h-1.5 text-[#262A2F]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex w-full items-end justify-between gap-2.5 !pr-6">
        <div className="flex flex-col gap-2 w-full">
          <div className="text-xs text-light-3 font-semibold">Multiplier</div>
          <div className="flex items-center gap-1 p-2 rounded-lg bg-dark-1 hover:bg-dark-6 transition-colors duration-200">
            <Input
              type="number"
              step="0.01"
              min="1.01"
              max="99"
              onBlur={(e) => {
                const newMultiplier = parseFloat(e.target.value);
                if (newMultiplier >= 1.0 && newMultiplier <= 99) {
                  setMultiplier(newMultiplier);
                  const newPercentage = 99 / newMultiplier;
                  setPercentage(newPercentage);
                } else {
                  toast.error(
                    "Multiplier must be higher than 1.00 and less than 99.",
                  );
                  setMultiplier(99 / percentage);
                  e.target.value = multiplier.toFixed(2);
                }
              }}
              ref={multiplierRef}
              variant="transparent"
              icon={<XMarkFull className="text-[#727D96] size-[14px]" />}
              iconClassName="left-2.5"
              className="text-sm font-bold text-light-1 p-0 px-9"
            />
          </div>
        </div>
        <div className="flex flex-col gap-2 w-full select-none">
          <div className="text-xs text-light-3 font-semibold">Roll</div>
          <div
            className="flex items-center gap-1 p-2 rounded-lg cursor-pointer select-none bg-dark-1 hover:bg-dark-6 transition-colors duration-200"
            onClick={() => {
              const newRoll = roll === ("over" as RollType) ? "under" : "over";
              setRoll(newRoll as RollType);
            }}
          >
            <div className="flex h-8 px-2.5 items-center gap-2">
              <DownArrow
                className={cn(
                  "text-[#68E699] size-[14px]",
                  roll === ("over" as RollType) && "rotate-180",
                )}
              />
              <span className="capitalize font-bold text-sm text-light-1">
                {roll}{" "}
                {roll === ("over" as RollType)
                  ? (100 - percentage).toFixed(2)
                  : percentage.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 w-full">
          <div className="text-xs text-light-3 font-semibold">Win Chance</div>
          <div className="flex items-center gap-1 p-2 rounded-lg bg-dark-1 hover:bg-dark-6 transition-colors duration-200">
            <Input
              type="number"
              step="0.01"
              min="1"
              max="99"
              onBlur={(e) => {
                const newWinChance = parseFloat(e.target.value);
                if (newWinChance >= 1 && newWinChance <= 99) {
                  setPercentage(newWinChance);
                  setMultiplier(99 / newWinChance);
                } else {
                  toast.error("Win Chance must be between 1 and 99.");
                  setPercentage(percentage);
                  e.target.value = percentage.toFixed(2);
                }
              }}
              ref={winChanceRef}
              variant="transparent"
              icon={<Percentage className="text-[#727D96] size-[14px]" />}
              iconClassName="left-2.5"
              className="text-sm font-bold text-light-1 p-0 px-9"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiceGame;
