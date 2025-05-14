import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

import type { CaseWithSkinsInterface } from "@/features/battles/types";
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
  battleCase: CaseWithSkinsInterface;
  currentRound: number;
  details?: boolean;
}) => {
  const caseInspectorModal = useModal(EModalType.CASE_INSPECTOR);

  const isActive = index === currentRound;

  const handleViewCase = (crate: CaseWithSkinsInterface) => {
    caseInspectorModal.openModal({
      content: crate,
    });
  };

  return (
    <div
      className={twMerge(
        "flex size-[60px]  items-center justify-start gap-1 rounded-md transition  hover:cursor-pointer px-3 opacity-40",
        isActive && "z-20  px-2 opacity-100 w-[181px] transition",
      )}
      key={`case-${index}`}
      onClick={() => handleViewCase(battleCase)}
    >
      <div
        className={cn(
          "flex w-[74px] h-[43px] items-center justify-center rounded-md transition -mx-[22px]",
          isActive && " justify-start w-[118px] h-[60px] mb-2 transition",
        )}
      >
        <Image
          src={battleCase.imageUrl}
          alt="Cases"
          className="relative object-contain "
          width={100}
          height={100}
        />
      </div>

      <div
        className={cn(
          "relative left-[-10px] flex-col gap-1 hidden ",
          isActive && "flex",
        )}
      >
        <span className="mt-1 w-full truncate text-xs text-light-2">
          {battleCase.name}
        </span>
        <div className="flex items-center gap-1 text-xs font-semibold text-white">
          {/* <Coin className="size-3 md:size-3.5" /> */}
          <Image
            src="/icons/coin.svg"
            alt=""
            className="size-3 md:size-3.5"
            width={16}
            height={16}
          />

          <span>{battleCase.price}</span>
        </div>
      </div>
    </div>
  );
};

export default CaseItem;
