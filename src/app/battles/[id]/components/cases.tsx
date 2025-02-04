import React from "react";

import type { ICase } from "@/features/battles/types";

import CaseItem from "./case-item";

const Cases = ({ cases, selector, currentRound }: ICasesProps) => {
  return (
    <div className="relative flex h-16 w-[calc(88px*3)] gap-0.5">
      {selector && <div className="selector" />}
      <div className="relative flex h-16 w-[calc(88px*3)]  items-center overflow-hidden">
        <div
          className="absolute flex gap-2 transition-all duration-300"
          style={{
            transform: `translateX(-${currentRound >= 2 ? 88 * (currentRound - 2) : 0}px)`,
          }}
        >
          {cases &&
            cases.map((battleCase, index) => {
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
