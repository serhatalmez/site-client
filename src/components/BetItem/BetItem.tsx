import React from "react";

import "@/components/BetItem/BetItem.scss";
import { IRouletteBet } from "@/contexts/RouletteContext/types";
import Image from "next/image";

import { LevelArea } from "@/components/LevelArea";
import { BetAnimatedNumber } from "@/components/BetAnimatedNumber";

import { commafy } from "@/utils/commafy";
import { ICrashBet } from "@/features/crash/types";
import { twMerge } from "tailwind-merge";
import { Icons } from "@/constants/icons";

const BetItem = ({
  bet,
  mine,
  finalized,
  won,
  blink,
  multiplier,
  disableLevels = false,
}: BetItemProps) => {
  return (
    <div
      className={twMerge(
        "bet-item !bg-dark-secondary flex items-center justify-between p-2 !rounded-md !border-[#1A1A1A]",
        mine ? "my-bet-item" : "",
        finalized && !won ? "lost" : "",
        blink && won ? "blink-animation" : ""
      )}
    >
      <div className="flex items-center gap-2">
        <Image
          width={32}
          height={32}
          src={bet.avatar}
          className="rounded-full !w-8 !h-8"
          alt="User Avatar"
        />
        <div className="text-sm text-white">{bet.displayName}</div>
        {!disableLevels && <LevelArea level={bet.currentLevel.Level} />}
      </div>
      <div className="amount">
        {!finalized ? (
          <span
            className={twMerge("color-primary",
              finalized && won ? "color-green" : ""
            )}
          >
        <BetAnimatedNumber value={bet.amount} />
      </span>
      ) : (
      <span className={won ? "color-green" : "color-red"}>
        {won ? "+" : "-"}
        {commafy(won ? bet.amount * multiplier : 0)}
      </span>
        )}
      <Icons.Coin/>
    </div>
    </div >
  );
};

interface BetItemProps {
  bet: IRouletteBet | ICrashBet;
  mine: boolean;
  finalized: boolean;
  won: boolean;
  blink: boolean;
  multiplier: number;
  disableLevels?: boolean;
}

export { BetItem };
