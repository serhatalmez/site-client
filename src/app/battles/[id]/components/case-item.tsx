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
import { CoinDisplayer } from "@/components/coin-displayer";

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
              "relative flex items-center justify-center transition-all hover:cursor-pointer group hover:bg-[#171B20] rounded-lg p-2",
              isActive && isTile === false && "z-20",
              isActive && "bg-dark-1",
              !isTile ? "w-[56px] h-[56px]" : "w-[80px] h-[80px]",
            )}
            onClick={() => handleViewCase(battleCase)}
          >
            <div
              className={cn(
                "transition-all duration-300 group-hover:brightness-[1.2]",
              )}
            >
              <Imgproxy
                src={battleCase.imageUrl}
                alt="case"
                width={90}
                height={90}
              />
            </div>
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <div className="flex flex-col items-center gap-1">
            <p className="max-w-24 truncate font-semibold text-light-4 ">
              {battleCase.name}
            </p>
            <CoinDisplayer amount={battleCase.price} />
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default CaseItem;
