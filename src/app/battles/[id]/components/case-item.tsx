import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

import { Icons } from "@/constants/icons";
import type { ICase } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { cn } from "@/lib/utils";

const CaseItem = ({
  index,
  battleCase,
  currentRound,
  details,
}: {
  index: number;
  battleCase: ICase;
  currentRound: number;
  details?: boolean;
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
        "flex h-fit w-20 items-center justify-center rounded-md transition",
        !isActive && "opacity-20",
        isActive && "scale-[1.15] w-32 mx-4",
      )}
      key={`case-${index.toString()}`}
      onClick={() => viewCase(battleCase)}
      role="button"
      tabIndex={0}
    >
      <Image
        src={battleCase.imageUrl}
        className={cn("z-10 mb-3 w-20", isActive && "scale-125")}
        alt="Cases"
        width={54}
        height={130}
      />
      {isActive && !details ? (
        <div className="absolute z-50 flex size-full items-center justify-center">
          <div className="absolute -top-2 z-50 size-0 rotate-180 border-x-8 border-b-[10px] border-x-transparent border-b-light-4" />
          <div className="absolute -bottom-2 z-50 size-0 border-x-8 border-b-[10px] border-x-transparent border-b-light-4" />
        </div>
      ) : (
        index === currentRound && (
          <div className="flex flex-col justify-center gap-1">
            <span className="max-w-20 truncate text-xs text-light-2">
              {battleCase.name}
            </span>
            <div className="flex items-center gap-1 text-sm font-semibold text-white">
              <Icons.Coin />
              <span>{battleCase.price}</span>
            </div>
          </div>
        )
      )}
    </div>
  );
};

export default CaseItem;
