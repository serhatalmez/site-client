"use client";

import type { CaseBattleInterface } from "@/features/battles/types";

import BattleTile from "./battle-tile";

interface BattlesListProps {
  battles: CaseBattleInterface[];
  isHistory?: boolean;
}

export function BattlesList({ battles, isHistory }: BattlesListProps) {
  return (
    <div className="flex w-full flex-col gap-3">
      {battles.map((battle, index) => (
        <BattleTile
          battle={battle}
          isHistory={isHistory}
          key={`battle-${battle.id}-${index}`}
        />
      ))}
    </div>
  );
}
