import type {
  CaseBattleInterface,
  CaseWithSkinsInterface,
} from "@/features/battles/types";
import { cn } from "@/lib/utils";

import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { BattleStates } from "@/features/battles/constants";
import CaseItem from "./case-item";

export default function Cases({
  flatCases,
  currentRound,
  isTile = false,
  battle,
}: {
  flatCases: CaseWithSkinsInterface[];
  currentRound: number;
  isHistory?: boolean;
  battle?: CaseBattleInterface;
  isTile: boolean;
}) {
  const { isMobile } = useDeviceSize();
  const roundsToMove = isTile ? (isMobile ? 2 : 6) : isMobile ? 5 : 6;
  const caseSize = isTile ? 96 : 62;

  return (
    <div
      className={
        "relative flex size-full justify-start overflow-hidden truncate"
      }
    >
      {battle?.state === BattleStates.PLAYING && (
        <div className="absolute right-1.5 top-1 z-50 rounded-lg bg-dark-1 p-1 px-2 text-xs font-semibold text-light-4">
          <p>
            {currentRound + 1}/{flatCases.length}
          </p>
        </div>
      )}

      <div
        className={cn(
          "flex left-0 gap-1 flex-row items-center justify-start transition-all duration-300 ease-in-out truncate relative shrink-0 p-1",
        )}
        style={
          currentRound >= roundsToMove
            ? {
                left: `-${caseSize * (currentRound - roundsToMove) + (isMobile && !isTile ? 48 : 0)}px`,
              }
            : {
                left: `0`,
              }
        }
      >
        {flatCases.map((battleCase, index) => {
          return (
            <CaseItem
              key={index}
              index={index}
              battleCase={battleCase}
              currentRound={
                battle?.state === BattleStates.PLAYING ? currentRound : -1
              }
              isTile={isTile}
            />
          );
        })}
      </div>
    </div>
  );
}
