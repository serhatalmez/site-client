import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

import type { ICase } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

const CaseItem = ({
  index,
  battleCase,
  currentRound,
}: {
  index: number;
  battleCase: ICase;
  currentRound: number;
}) => {
  let cumulativeIndex = 0;
  const { openModal } = useModal(EModalType.CASE_INSPECTOR);

  const caseElements = Array.from({
    length: battleCase.amount ?? 0,
  }).map((_, subIndex) => {
    const isActive = cumulativeIndex + subIndex === currentRound;

    const viewCase = (crate: ICase) => {
      openModal({
        content: crate,
      });
    };

    return (
      <div
        className={twMerge(
          "relative flex w-20 h-24 items-center justify-center overflow-hidden rounded-md transition",
          !isActive && "opacity-50",
          isActive && "scale-125",
        )}
        key={`case-${index.toString()}-${subIndex.toString()}`}
        onClick={() => viewCase(battleCase)}
        role="button"
        tabIndex={0}
      >
        <Image
          src={battleCase.imageUrl}
          className="absolute z-10 mb-3.5"
          alt="Cases"
          width={200}
          height={130}
        />
      </div>
    );
  });

  cumulativeIndex += battleCase.amount ?? 0;
  return caseElements;
};

export default CaseItem;
