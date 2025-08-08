import { Trans } from "@lingui/react/macro";
import React, { useMemo } from "react";

import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { BattleStates } from "@/features/battles/constants";
import type {
  CaseBattleInterface,
  CaseWithSkinsInterface,
} from "@/features/battles/types";
import Rounds from "@/icons/rounds.svg";
import { cn } from "@/lib/utils";

import CaseItem from "./case-item";

export default function Cases({
  flatCases,
  currentRound,
  isHistory,
  battle,
  noBorder,
  isTile = false,
}: {
  flatCases: CaseWithSkinsInterface[];
  currentRound: number;
  isHistory?: boolean;
  noBorder?: boolean;
  battle?: CaseBattleInterface;
  isTile: boolean;
}) {
  const { isMobile } = useDeviceSize();

  const windowSize = useMemo(() => {
    if (isMobile) return 1;
    return 5;
  }, [isMobile]);

  const halfWindow = Math.floor(windowSize / 2);
  let start = Math.max(0, currentRound - halfWindow);
  let end = start + windowSize;

  if (end > flatCases.length) {
    end = flatCases.length;

    start = Math.max(0, end - windowSize);
  }

  const visibleCases = flatCases.slice(start, end);

  return (
    <div
      className={cn(
        "relative flex size-full overflow-hidden justify-center truncate",
        isTile && "justify-start",
      )}
    >
      <RoundsIndicator
        battle={battle}
        currentRound={currentRound}
        isHistory={isHistory}
      />
      <div
        className={cn(
          "flex left-0 flex-row items-center justify-start transition-all duration-300 ease-in-out truncate relative",
          isTile && "scale-[1.2] ml-[16px] mt-4",
        )}
      >
        {visibleCases.map((battleCase, index) => {
          return (
            <CaseItem
              key={index + start}
              index={index + start}
              battleCase={battleCase}
              currentRound={currentRound}
              details={noBorder}
              isTile={isTile}
            />
          );
        })}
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
    <div className="absolute left-2 top-2 z-10 flex h-7 items-center justify-center gap-2 rounded bg-light-5 px-2 font-medium">
      <Rounds className="size-3.5 text-light-2" />
      {battle.state === BattleStates.PREPARING && (
        <div className="text-xs text-white">
          {casesTotal} <Trans id="battle.cases.rounds">Rounds</Trans>
        </div>
      )}

      {battle.state === BattleStates.FINISHED && (
        <div className="text-xs text-white">
          {" "}
          <Trans id="battle.cases.finished">Finished</Trans>
        </div>
      )}

      {battle.state === BattleStates.PLAYING && (
        <div className="text-xs text-white">
          {currentRound + 1} / {casesTotal}
        </div>
      )}
      {battle.state === BattleStates.COUNTDOWN && (
        <div className="text-xs text-white">
          {" "}
          {<Trans id="battle.cases.starting">Starting</Trans>}
        </div>
      )}
    </div>
  );
};
