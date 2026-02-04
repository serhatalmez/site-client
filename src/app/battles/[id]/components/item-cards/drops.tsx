"use client";

import React, { useMemo } from "react";

import ItemCard from "@/components/item-card";
import { BattlePlayerMode, BattleStates } from "@/features/battles/constants";
import type { CaseSkinInterface } from "@/features/battles/types";
import { cn } from "@/lib/utils";

interface DropsProps {
  currentState: BattleStates | null;
  totalRounds: number;
  lastRoundId: number;
  drops: CaseSkinInterface[] | null;
  playerMode: BattlePlayerMode;
}

const DROP_COLUMNS = {
  [BattlePlayerMode.ONE_V_ONE]: "md:grid-cols-3 grid-cols-2",
  [BattlePlayerMode.ONE_V_ONE_V_ONE]: "md:grid-cols-1 grid-cols-2",
  [BattlePlayerMode.TWO_V_TWO]: "md:grid-cols-2 grid-cols-1",
  [BattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: "md:grid-cols-2 grid-cols-1",
  [BattlePlayerMode.THREE_V_THREE]: "grid-cols-1",
};

const Drops: React.FC<DropsProps> = ({
  currentState,
  totalRounds,
  lastRoundId,
  drops,
  playerMode,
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
    <div
      className={cn(
        "relative mt-0 grid h-fit w-full justify-between gap-2 overflow-hidden",
        DROP_COLUMNS[playerMode],
      )}
    >
      {computedDrops.reverse().map((item, index) => (
        <ItemCard key={index} item={item} index={index} />
      ))}
    </div>
  );
};

export default Drops;
