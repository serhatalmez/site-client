import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

import { BetAnimatedNumber } from "@/components/BetAnimatedNumber";
import { LevelArea } from "@/components/LevelArea";
import { Icons } from "@/constants/icons";
import type { IRouletteBet } from "@/contexts/RouletteContext/types";
import { commafy } from "@/utils/commafy";

const BetItem = ({
  bet,
  finalized,
  won,
  blink,
  multiplier,
  disableLevels = false,
}: BetItemProps) => {
  return (
    <div
      className={twMerge(
        "flex items-center justify-between !rounded-md",
        finalized && !won ? "lost" : "",
        blink && won ? "blink-animation" : "",
      )}
    >
      <div className="flex items-center gap-2">
        <Image
          width={32}
          height={32}
          src={bet.avatar}
          className="!h-6 !w-6 rounded-full"
          alt="User Avatar"
        />
        {!disableLevels && (
          <LevelArea
            level={bet.currentLevel.Level}
            rank={bet.currentLevel.Tier}
            useRank={true}
          />
        )}
        <div className="text-sm text-white">{bet.displayName}</div>
      </div>
      <div className="flex items-center gap-1">
        {!finalized ? (
          <span
            className={twMerge(
              "text-sm text-primary",
              finalized && won ? "text-green-500" : "",
            )}
          >
            <BetAnimatedNumber value={bet.amount} />
          </span>
        ) : (
          <span
            className={twMerge(
              "text-sm",
              won ? "text-green-500" : "text-red-500",
            )}
          >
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
  bet: IRouletteBet;
  mine: boolean;
  finalized: boolean;
  won: boolean;
  blink: boolean;
  multiplier: number;
  disableLevels?: boolean;
}

export { BetItem };
