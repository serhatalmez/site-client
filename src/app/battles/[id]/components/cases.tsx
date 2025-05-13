import React from "react";

import type {
  CaseBattleInterface,
  CaseWithSkinsInterface,
} from "@/features/battles/types";
// import { BattleStates } from "@/features/battles/constants";
// import Rounds from "@/icons/rounds.svg";
import { cn } from "@/lib/utils";

import CaseItem from "./case-item";
const Cases = ({
  cases,
  currentRound,
  selector,
  battle,
  isHistory,
  noBorder,
  totalRounds,
  containerWidth = 430,
}: ICasesProps) => {
  const [isBattleFinished, setIsBattleFinished] = React.useState(false);

  React.useEffect(() => {
    if (battle?.state === "FINISHED" || battle?.state === "PREPARING") {
      setIsBattleFinished(true);
    }
  }, [battle]);

  if (isBattleFinished && totalRounds) {
    currentRound = totalRounds - 1;
  }

  const windowSize = 7;
  const defaultCaseWidth = 54;
  const activeCaseWidth = 181;
  const halfWindow = Math.floor(windowSize / 2);

  let start = Math.max(0, currentRound - halfWindow);
  let end = start + windowSize;

  if (end > totalRounds!) {
    end = totalRounds!;
    start = Math.max(0, end - windowSize);
  }

  const visibleCases = cases.slice(start, end);
  const relativeIndex = currentRound - start;

  const centerOffset = containerWidth / 2 - activeCaseWidth / 2;
  const shift =
    defaultCaseWidth * relativeIndex + (activeCaseWidth - defaultCaseWidth) / 2;

  const transformX =
    isHistory || isBattleFinished
      ? "none"
      : `translateX(${centerOffset - shift}px)`;

  return (
    <div
      className={cn("relative flex items-center rounded-lg  h-[60px]")}
      style={{
        width: `${containerWidth}px`,
      }}
    >
      {/* {selector && <div className="selector" />} */}
      <div className="relative flex size-full items-center justify-start overflow-hidden">
        <div
          className="absolute flex items-center transition-all duration-300"
          style={{
            transform: transformX,
          }}
        >
          {visibleCases.map((battleCase, index) => {
            const realIndex = start + index;
            return (
              <CaseItem
                key={realIndex}
                index={realIndex}
                battleCase={battleCase}
                currentRound={isBattleFinished ? -1 : currentRound}
                details={noBorder}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

interface ICasesProps {
  cases: CaseWithSkinsInterface[];
  currentRound: number;
  totalRounds?: number | null;
  selector: boolean;
  battle?: CaseBattleInterface;
  isHistory?: boolean;
  noBorder?: boolean;
  containerWidth?: number;
}

// const RoundsIndicator = ({
//     battle,
//     currentRound,
// }: {
//     battle: ICaseBattle;
//     currentRound: number;
// }) => {
//     const casesTotal = battle.cases.reduce((acc, caseItem) => {
//         return acc + (caseItem.amount || 1);
//     }, 0);

//     return (
//         <div className="absolute left-2 top-2 z-10 flex h-7 items-center justify-center gap-2 rounded bg-light-4 p-2 font-medium">
//             {battle.state === BattleStates.PREPARING && (
//                 <>
//                     <Rounds className="size-3.5 text-yellow-2" />
//                     <span className="text-xs text-white">
//                         {casesTotal} Rounds
//                     </span>
//                 </>
//             )}

//             {battle.state === BattleStates.FINISHED && (
//                 <>
//                     <Rounds className="size-3.5 text-yellow-2" />
//                     <span className="text-xs text-white">Finished</span>
//                 </>
//             )}

//             {battle.state === BattleStates.PLAYING && (
//                 <>
//                     <Rounds className="size-3.5 text-yellow-2" />
//                     <span className="text-xs text-white">
//                         {currentRound + 1} / {casesTotal}
//                     </span>
//                 </>
//             )}
//         </div>
//     );
// };

export { Cases };
