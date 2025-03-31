import React from "react";

import { Icons } from "@/constants/icons";
import type { ICase, ICaseBattle } from "@/features/battles/types";

import CaseItem from "./case-item";

const Cases = ({ cases, currentRound, battle }: ICasesProps) => {
  const flatCases = cases.reduce<ICase[]>((acc, caseItem) => {
    return acc.concat(Array(caseItem.amount || 1).fill(caseItem));
  }, []);

  return (
    <div className="w-full md:flex-1">
      <div className="h-20 w-full rounded-lg border border-gray-secondary bg-[#13141B] p-2 md:h-24 md:p-3">
        {battle?.cases && (
          <div className="relative">
            <RoundsIndicator battle={battle} currentRound={currentRound} />
            <div className="relative flex h-16 w-full items-center overflow-hidden">
              <div
                className="absolute flex gap-1 transition-all duration-300"
                style={{
                  transform: `translateX(-${
                    currentRound >= 2 ? 80 * (currentRound - 2) : 0
                  }px)`,
                }}
              >
                {flatCases &&
                  flatCases.map((battleCase, index) => {
                    return (
                      <CaseItem
                        key={index}
                        index={index}
                        battleCase={battleCase}
                        currentRound={currentRound}
                      />
                    );
                  })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

interface ICasesProps {
  cases: ICase[];
  currentRound: number;
  selector: boolean;
  battle?: ICaseBattle;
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
    <div className="absolute left-0 top-0 z-10 flex h-7 items-center justify-center gap-2 rounded bg-[#313643] p-2">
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
