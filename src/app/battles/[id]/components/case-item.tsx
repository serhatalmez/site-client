import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

import type { CaseWithSkinsInterface } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
import { tr } from "motion/react-m";
import { Imgproxy } from "@/components/imgproxy";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const CaseItem = ({
  index,
  battleCase,
  currentRound,
  isTile,
  isBattleFinished,
}: {
  index: number;
  battleCase: CaseWithSkinsInterface;
  currentRound: number;
  isTile: boolean;
  isBattleFinished?: boolean;
}) => {
  const caseInspectorModal = useModal(EModalType.CASE_INSPECTOR);

  const isActive = index === currentRound && !isBattleFinished;
  // const isActive = true;

  const handleViewCase = (crate: CaseWithSkinsInterface) => {
    caseInspectorModal.openModal({
      content: crate,
    });
  };

  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger asChild>
          <div
            className={twMerge(
              "relative transition-all hover:cursor-pointer group hover:bg-[#171B20] rounded-lg",
              isActive && isTile === false && "z-20",
              isActive && "bg-dark-1",
              !isTile ? "w-[56px] h-[56px]" : "w-[90px] h-[90px]",
            )}
            onClick={() => handleViewCase(battleCase)}
          >
            <div
              className={cn(
                "absolute transition-all duration-300 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 group-hover:brightness-[1.2]",
                !isTile ? "w-[70px]" : "w-[100px]",
              )}
            >
              {" "}
              <Imgproxy
                src={battleCase.imageUrl}
                alt="case"
                className={cn("mb-3", !isTile ? "w-[70px]" : "w-[100px]")}
                width={100}
                height={100}
              />
            </div>
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <div className="flex flex-col gap-1 items-center">
            <p className="font-medium text-light-2 max-w-24 truncate ">
              {battleCase.name}
            </p>
            <div className="flex items-center gap-2">
              <Coin className="size-3.5" />
              <span className="text-sm font-semibold text-light-1">
                {battleCase.price?.toFixed(2)}
              </span>
            </div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default CaseItem;
