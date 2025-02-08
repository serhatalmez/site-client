import React from "react";

import type { ICase } from "@/features/battles/types";

import CaseItem from "./case-item";

const Cases = ({ cases, selector, currentRound }: ICasesProps) => {
  const flatCases = cases.reduce<ICase[]>((acc, caseItem) => {
    return acc.concat(Array(caseItem.amount || 1).fill(caseItem));
  }, []);

  return (
    <div className="relative flex h-16 w-72 gap-0.5 rounded-md border border-[#282B39] bg-dark-main">
      {selector && <div className="selector" />}
      <div className="relative flex h-16 w-full items-center overflow-hidden">
        <div
          className="absolute flex gap-1 transition-all duration-300"
          style={{
            transform: `translateX(-${currentRound >= 2 ? 80 * (currentRound - 2) : 0}px)`,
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
  );
};

interface ICasesProps {
  cases: ICase[];
  currentRound: number;
  selector: boolean;
}

export { Cases };
