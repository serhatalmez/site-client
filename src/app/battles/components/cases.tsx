import { TooltipArrow } from "@radix-ui/react-tooltip";
import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { ICase } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

const Cases = ({
  cases,
  selector,
  currentRound,
  isFinished,
  isRunning,
}: ICasesProps) => {
  const { openModal } = useModal(EModalType.CASE_INSPECTOR);
  let cumulativeIndex = 0;

  return (
    <div className="relative flex h-24 gap-0.5">
      {selector && <div className="selector" />}
      <div className="relative flex w-[352px] items-center">
        <div
          className="absolute flex gap-2 transition-all duration-300"
          style={{
            transform: `translateX(-${currentRound >= 3 ? 84 * (currentRound - 1) : 0}px)`,
          }}
        >
          {cases &&
            cases.map((battleCase, index) => {
              const caseElements = Array.from({
                length: battleCase.amount ?? 0,
              }).map((_, subIndex) => {
                const isActive =
                  cumulativeIndex + subIndex === currentRound &&
                  !isFinished &&
                  isRunning;

                const viewCase = (crate: ICase) => {
                  openModal({
                    content: crate,
                  });
                };

                return (
                  <TooltipProvider
                    key={`case-${index.toString()}-${subIndex.toString()}`}
                  >
                    <Tooltip>
                      <TooltipTrigger>
                        <div
                          className={twMerge(
                            "relative w-full flex size-20 items-center justify-center overflow-hidden rounded-md border border-transparent shadow-inner bg-gray-dark transition hover:border-gold-main",
                            isActive && "border-gold-main",
                          )}
                          onClick={() => viewCase(battleCase)}
                          role="button"
                          tabIndex={0}
                        >
                          <Image
                            src={battleCase.imageUrl}
                            className="absolute z-10 mb-4 h-16 !max-w-24"
                            alt="Cases"
                            width={480}
                            height={320}
                            unoptimized
                          />

                          {isActive && (
                            <div className="absolute -bottom-2 h-2 w-full rounded-md bg-gold-main blur-md"></div>
                          )}
                        </div>
                      </TooltipTrigger>
                      <TooltipContent className="text-white">
                        <p>{battleCase.name}</p>
                        <TooltipArrow className="fill-gray-secondary" />
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                );
              });

              cumulativeIndex += battleCase.amount ?? 0;
              return caseElements;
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
  isFinished: boolean;
  isRunning: boolean;
}

export { Cases };
