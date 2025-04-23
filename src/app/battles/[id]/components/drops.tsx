"use client";

import React, { useMemo } from "react";
import { twMerge } from "tailwind-merge";

import ItemCard from "@/app/battles/components/item-card";
import type { ICaseBattle, ICaseSkin } from "@/features/battles/types";

interface DropsProps {
  battle: ICaseBattle;
  totalRounds: number;
  lastRoundId: number;
  drops: ICaseSkin[];
  amountWon: number;
  className?: string;
}

const Drops: React.FC<DropsProps> = ({
  battle,
  totalRounds,
  lastRoundId,
  drops,
  amountWon,

  className,
}) => {
  const displayItems = useMemo(() => {
    return Array.from({ length: totalRounds }, (_, index) => {
      if (battle.state === "FINISHED") {
        return drops[index];
      }

      if (battle.state === "PLAYING" && lastRoundId !== 0) {
        return lastRoundId === index ? undefined : drops[index];
      }
    });
  }, [totalRounds, drops, battle.state, lastRoundId]);

  const hasLost = battle.state === "FINISHED" && amountWon === 0;

  return (
    <div
      className={twMerge(
        hasLost && "opacity-50",
        className,
        "w-full flex flex-col",
      )}
    >
      <div className="relative mt-3 grid w-full grid-cols-drops justify-between gap-3 overflow-hidden last-odd:col-span-full max-md:grid-cols-mobile-drops">
        {displayItems.map((drop, index) => {
          return <ItemCard key={index} item={drop} orientation="vertical" />;
        })}
      </div>
    </div>
  );
};

export default Drops;
