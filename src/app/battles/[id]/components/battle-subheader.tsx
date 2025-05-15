import type { BattleStates } from "@/features/battles/constants";
import type { CaseWithSkinsInterface } from "@/features/battles/types";

import CaseCounter from "./case-counter";
import Cases from "./cases";

interface BattleSubHeaderProps {
  flatCases: CaseWithSkinsInterface[] | undefined;
  currentRound: number;
  totalRounds: number | null;
  currentBattleState: BattleStates;
}

export function BattleSubHeader({
  flatCases,
  currentRound,
  totalRounds,
  currentBattleState,
}: BattleSubHeaderProps) {
  if (!flatCases) return null;

  return (
    <div className="flex w-full flex-col items-center justify-between gap-3 md:gap-[24px]">
      <div className="relative">
        <CaseCounter
          totalRounds={totalRounds}
          currentBattleState={currentBattleState}
          currentRound={currentRound}
        />
      </div>

      <div className="relative">
        <Cases
          cases={flatCases}
          currentRound={currentRound}
          selector={false}
          totalRounds={totalRounds}
          noBorder
          isTile={false}
        />
      </div>
    </div>
  );
}
