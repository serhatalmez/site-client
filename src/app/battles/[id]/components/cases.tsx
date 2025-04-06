import React from "react";

import { Icons } from "@/constants/icons";
import type { ICase, ICaseBattle } from "@/features/battles/types";

import CaseItem from "./case-item";

const Cases = ({
  cases,
  currentRound,
  selector,
  battle,
  isHistory,
}: ICasesProps) => {
  const flatCases = cases.reduce<ICase[]>((acc, caseItem) => {
    return acc.concat(Array(caseItem.amount || 1).fill(caseItem));
  }, []);

  return (
    <div className="relative flex h-20 w-full gap-0.5 rounded-lg border border-gray-secondary bg-dark-4 p-2 md:h-24 md:p-3">
      {selector && <div className="selector" />}

      {battle && !isHistory && (
        <RoundsIndicator battle={battle} currentRound={currentRound} />
      )}

      <div className="relative flex h-16 w-full items-center justify-start overflow-hidden pl-2">
        <div
          className="flex gap-1 transition-all duration-300"
          style={{
            transform: isHistory
              ? "none"
              : `translateX(-${currentRound >= 2 ? 80 * (currentRound - 2) : 0}px)`,
          }}
        >
          {flatCases.map((battleCase, index) => (
            <CaseItem
              key={index}
              index={index}
              battleCase={battleCase}
              currentRound={currentRound}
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
}

export { Cases };

const RoundsIndicator = ({
  battle,
  currentRound,
}: {
  battle: ICaseBattle;
  currentRound: number;
}) => {
  return (
    <div className="absolute left-2 top-2 z-10 flex h-7 items-center justify-center gap-2 rounded bg-light-4 p-2">
      {battle.state === "PREPARING" && (
        <>
          <Icons.Rounds className="size-3.5 text-gold-main" />
          <span className="text-xs  text-white">
            {battle.cases.length} Rounds
          </span>
        </>
      )}

      {battle.state === "FINISHED" && (
        <>
          <Icons.Rounds className="size-3.5 text-gold-main" />
          <span className="text-xs  text-white">Finished</span>
        </>
      )}

      {battle.state === "PLAYING" && (
        <>
          <Icons.Rounds className="size-3.5 text-gold-main" />
          <span className="text-xs  text-white">
            {currentRound + 1} / {battle.cases.length}
          </span>
        </>
      )}
    </div>
  );
};
