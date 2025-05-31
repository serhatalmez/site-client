import React from "react";

import { BattleStates } from "@/features/battles/constants";
import type {
  CaseBattleInterface,
  CaseWithSkinsInterface,
} from "@/features/battles/types";
import Rounds from "@/icons/rounds.svg";
import { cn } from "@/lib/utils";

import CaseItem from "./case-item";
export default function Cases({
  cases,
  currentRound,
  selector,
  battle,
  isHistory,
  noBorder,
  totalRounds,
  containerWidth = 430,
  isTile = false,
}: {
  cases: CaseWithSkinsInterface[];
  currentRound: number;
  totalRounds?: number | null;
  selector: boolean;
  battle?: CaseBattleInterface;
  isHistory?: boolean;
  noBorder?: boolean;
  containerWidth?: number;
  isTile: boolean;
}) {
  const [isBattleFinished, setIsBattleFinished] = React.useState(false);

  React.useEffect(() => {
    if (battle?.state === "FINISHED" || battle?.state === "PREPARING") {
      setIsBattleFinished(true);
    }
  }, [battle]);

  if (isBattleFinished && totalRounds) {
    currentRound = totalRounds;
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
    isHistory || isBattleFinished || isTile
      ? "none"
      : `translateX(${centerOffset - shift}px)`;

  return (
    <div
      className={cn("relative flex items-center rounded-lg  h-[60px]")}
      style={{
        width: `${containerWidth}px`,
      }}
    >
      <RoundsIndicator
        battle={battle}
        currentRound={currentRound}
        isHistory={isHistory}
      />
      <div
        className={cn(
          "relative flex size-full items-center  mt-6 justify-start overflow-hidden",
          isTile && "scale-[1.2] ml-[64px]",
        )}
      >
        <div
          className="absolute flex items-center transition-all duration-300 hover:brightness-110"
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
                isTile={isTile}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

const RoundsIndicator = ({
  battle,
  currentRound,
  isHistory,
}: {
  battle: CaseBattleInterface | undefined;
  currentRound: number;
  isHistory?: boolean;
}) => {
  if (!(battle && !isHistory)) return null;

  const casesTotal = battle.cases.reduce((acc, caseItem) => {
    return acc + (caseItem.amount || 1);
  }, 0);

  return (
    <div className="absolute -top-2 left-2 z-10 flex h-7 items-center justify-center gap-2 rounded bg-light-5 px-2 font-medium">
      <Rounds className="size-3.5 text-yellow-2" />
      {battle.state === BattleStates.PREPARING && (
        <div className="text-xs text-white">{casesTotal} Rounds</div>
      )}

      {battle.state === BattleStates.FINISHED && (
        <div className="text-xs text-white">Finished</div>
      )}

      {battle.state === BattleStates.PLAYING && (
        <div className="text-xs text-white">
          {currentRound + 1} / {casesTotal}
        </div>
      )}
      {battle.state === BattleStates.COUNTDOWN && (
        <div className="text-xs text-white">Starting</div>
      )}
    </div>
  );
};
