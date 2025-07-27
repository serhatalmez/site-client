import type { CaseWithSkinsInterface } from "@/features/battles/types";

import CaseCounter from "./case-counter";
import Cases from "./cases";

interface BattleSubHeaderProps {
  cases: CaseWithSkinsInterface[];
  currentRound: number;
  totalRounds: number | null;
}

export function BattleSubHeader({
  cases,
  currentRound,
  totalRounds,
}: BattleSubHeaderProps) {
  return (
    <div className="flex w-full flex-col items-center justify-between gap-0 md:gap-3">
      <CaseCounter totalRounds={totalRounds} currentRound={currentRound} />

      <Cases
        cases={cases}
        currentRound={currentRound}
        noBorder
        isTile={false}
      />
    </div>
  );
}
