import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

import type { ICase } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { cn } from "@/lib/utils";

const CaseItem = ({
  index,
  battleCase,
  currentRound,
}: {
  index: number;
  battleCase: ICase;
  currentRound: number;
}) => {
  const { openModal } = useModal(EModalType.CASE_INSPECTOR);

  const isActive = index === currentRound;

  const viewCase = (crate: ICase) => {
    openModal({
      content: crate,
    });
  };

  return (
    <div
      className={twMerge(
        "flex h-fit w-max items-center scale-110 justify-center rounded-md transition",
        !isActive && "opacity-20",
        isActive && "scale-[1.25]",
      )}
      key={`case-${index.toString()}`}
      onClick={() => viewCase(battleCase)}
      role="button"
      tabIndex={0}
    >
      <Image
        src={battleCase.imageUrl}
        className={cn("z-10 w-24 mb-3", isActive && "scale-125")}
        alt="Cases"
        width={200}
        height={130}
      />
      {isActive && (
        <div className="absolute z-50 flex size-full items-center justify-center">
          <div className="absolute -top-2 z-50 size-0 rotate-180 border-x-8 border-b-[10px] border-x-transparent border-b-light-4" />
          <div className="absolute -bottom-2 z-50 size-0 border-x-8 border-b-[10px] border-x-transparent border-b-light-4" />
        </div>
      )}
    </div>
  );
};

export default CaseItem;
