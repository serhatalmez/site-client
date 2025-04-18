import React from "react";

import { Icons } from "@/constants/icons";
import type { ICase, ICaseBattle } from "@/features/battles/types";
import { cn } from "@/lib/utils";

import CaseItem from "./case-item";

const Cases = ({
  cases,
  currentRound,
  selector,
  battle,
  isHistory,
  noBorder,
}: ICasesProps) => {
  const flatCases = cases.reduce<ICase[]>((acc, caseItem) => {
    return acc.concat(Array(caseItem.amount || 1).fill(caseItem));
  }, []);

  const isBattleFinished =
    battle?.state === "FINISHED" || battle?.state === "PREPARING";
  if (isBattleFinished) {
    currentRound = flatCases.length - 1;
  }

  return (
    <div
      className={cn(
        "relative flex h-full w-full gap-0.5 rounded-lg bg-dark-4 md:h-24",
        !noBorder && "border border-gray-secondary",
      )}
    >
      {selector && <div className="selector" />}
      {battle && !isHistory && (
        <RoundsIndicator battle={battle} currentRound={currentRound} />
      )}
      <div className="relative flex size-full items-center justify-start overflow-hidden pl-2">
        <div
          className="absolute flex items-center gap-2 transition-all duration-300"
          style={{
            transform:
              isHistory || isBattleFinished
                ? "none"
                : `translateX(-${!isBattleFinished && (currentRound >= 2 ? 105.6 * (currentRound - 1) : 0)}px)`,
          }}
        >
          {flatCases.map((battleCase, index) => (
            <CaseItem
              key={index}
              index={index}
              battleCase={battleCase}
              currentRound={isBattleFinished ? -1 : currentRound}
              details={noBorder}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

interface ICasesProps {
  cases: ICase[];
  currentRound: number;
  selector: boolean;
  battle?: ICaseBattle;
  isHistory?: boolean;
  noBorder?: boolean;
}

const RoundsIndicator = ({
  battle,
  currentRound,
}: {
  battle: ICaseBattle;
  currentRound: number;
}) => {
  const casesTotal = battle.cases.reduce((acc, caseItem) => {
    return acc + (caseItem.amount || 1);
  }, 0);

  return (
    <div className="absolute left-2 top-2 z-10 flex h-7 items-center justify-center gap-2 rounded bg-light-4 p-2 font-medium">
      {battle.state === "PREPARING" && (
        <>
          <Icons.Rounds className="size-3.5 text-gold-main" />
          <span className="text-xs text-white">{casesTotal} Rounds</span>
        </>
      )}

      {battle.state === "FINISHED" && (
        <>
          <Icons.Rounds className="size-3.5 text-gold-main" />
          <span className="text-xs text-white">Finished</span>
        </>
      )}

      {battle.state === "PLAYING" && (
        <>
          <Icons.Rounds className="size-3.5 text-gold-main" />
          <span className="text-xs text-white">
            {currentRound + 1} / {casesTotal}
          </span>
        </>
      )}
    </div>
  );
};

export { Cases };
