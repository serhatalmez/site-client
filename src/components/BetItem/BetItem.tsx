import React from "react";

import "@/components/BetItem/BetItem.scss";
import { IRouletteBet } from "@/contexts/RouletteContext/types";
import Image from "next/image";

import { LevelArea } from "@/components/LevelArea";
import { BetAnimatedNumber } from "@/components/BetAnimatedNumber";

import { commafy } from "@/utils/commafy";
import { ICrashBet } from "@/features/crash/types";

const BetItem = ({
  bet,
  mine,
  finalized,
  won,
  blink,
  multiplier,
  disableLevels = false,
}: BetItemProps) => {
  const getLevelByExp = (xp: number): number => {
    return Math.floor(xp / 1000);
  };

  return (
    <div
      className={`bet-item ${mine ? "my-bet-item" : ""} ${
        finalized && !won ? "lost" : ""
      } ${blink && won ? "blink-animation" : ""}`}
    >
      <div className="user-info">
        <Image
          width={32}
          height={32}
          src={bet.avatar}
          className="avatar"
          alt="User Avatar"
        />
        {!disableLevels && <LevelArea level={getLevelByExp(bet.xp)} />}
        <div className="name">{bet.displayName}</div>
      </div>
      <div className="amount">
        {!finalized ? (
          <span
            className={`gradient-primary ${
              finalized && won ? "color-green" : ""
            }`}
          >
            <BetAnimatedNumber value={bet.amount} />
          </span>
        ) : (
          <span className={won ? "color-green" : "color-red"}>
            {won ? "+" : "-"}
            {commafy(won ? bet.amount * multiplier : 0)}
          </span>
        )}
        <Image
          width={20}
          height={20}
          src="/assets/img/app/chips.svg"
          alt="Chips"
        />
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
