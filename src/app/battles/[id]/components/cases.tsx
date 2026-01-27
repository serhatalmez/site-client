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
  const roundsToMove = isTile ? (isMobile ? 2 : 6) : isMobile ? 5 : 7;
  const caseSize = isTile ? 94 : 60;

  return (
    <div
      className={
        "relative flex size-full overflow-hidden truncate justify-start"
      }
    >
      {(battle && battle.state === BattleStates.FINISHED) ||
        (currentRound + 1 > 0 && (
          <div className="bg-[#303942] absolute right-1.5 top-1 p-1 px-2 rounded-lg text-xs font-semibold text-light-3 z-50">
            <p>
              {currentRound + 1}/{flatCases.length}
            </p>
          </div>
        ))}
      <div
        className={cn(
          "flex left-0 flex-row items-center justify-start transition-all duration-300 ease-in-out truncate relative gap-1 shrink-0",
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
              currentRound={currentRound}
              isTile={isTile}
            />
          );
        })}
      </div>
    </div>
  );
}
