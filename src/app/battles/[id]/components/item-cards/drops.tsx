"use client";

import React, { useMemo } from "react";

import ItemCard from "@/app/battles/[id]/components/item-cards/item-card";
import { BattleStates } from "@/features/battles/constants";
import type { CaseSkinInterface } from "@/features/battles/types";

interface DropsProps {
  currentState: BattleStates | null;
  totalRounds: number;
  lastRoundId: number;
  drops: CaseSkinInterface[] | null;
}

const Drops: React.FC<DropsProps> = ({
  currentState,
  totalRounds,
  lastRoundId,
  drops,
}) => {
  const computedDrops = useMemo(() => {
    return Array.from({ length: totalRounds }, (_, index) => {
      if (!drops) return undefined;
      const drop = drops?.[index];
      const isFinished = currentState === BattleStates.FINISHED;
      const isPastRound =
        currentState === BattleStates.PLAYING && lastRoundId !== index;

      const shouldShow = isFinished || isPastRound;

      if (!shouldShow || !drop?.color) return undefined;
      return drop;
    });
  }, [currentState, drops, lastRoundId, totalRounds]);

  return (
    <div className="relative mt-0 grid h-fit w-full grid-cols-1 justify-between gap-3 overflow-hidden lg:grid-cols-2">
      {computedDrops.map((item, index) => (
        <ItemCard key={index} item={item} />
      ))}
    </div>
  );
};

export default Drops;
