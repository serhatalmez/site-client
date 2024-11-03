import "@/components/BetItem/BetItem.scss";

import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

import { BetAnimatedNumber } from "@/components/BetAnimatedNumber";
import { LevelArea } from "@/components/LevelArea";
import { Icons } from "@/constants/icons";
import type { IRouletteBet } from "@/contexts/RouletteContext/types";
import type { ICrashBet } from "@/features/crash/types";
import { commafy } from "@/utils/commafy";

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
        "bet-item flex items-center justify-between !rounded-md !border-[#1A1A1A] !bg-dark-secondary p-2",
        mine ? "my-bet-item" : "",
        finalized && !won ? "lost" : "",
        blink && won ? "blink-animation" : "",
      )}
    >
      <div className="flex items-center gap-2">
        <Image
          width={32}
          height={32}
          src={bet.avatar}
          className="!h-8 !w-8 rounded-full"
          alt="User Avatar"
        />
        <div className="text-sm text-white">{bet.displayName}</div>
        {!disableLevels && <LevelArea level={bet.currentLevel.Level} />}
      </div>
      <div className="amount">
        {!finalized ? (
          <span
            className={twMerge(
              "color-primary",
              finalized && won ? "color-green" : "",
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
        <Icons.Coin />
      </div>
    </div>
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
