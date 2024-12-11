import { twMerge } from "tailwind-merge";

import { Icons } from "@/constants/icons";
import type { EBattlePlayerMode } from "@/features/battles/constants";

interface SpinnerSelectorProps {
  isEnded?: boolean;
  isPreparing: boolean;
  slots?: number;
  seat: number;
  playerMode?: EBattlePlayerMode;
}

export const SpinnerSelector = ({
  isEnded,
  isPreparing,
  slots,
  seat,
  playerMode,
}: SpinnerSelectorProps) => {
  if (isEnded && isPreparing) return null;

  return (
    <Icons.SpinnerSelector
      className={
        !playerMode
          ? twMerge(
              "absolute -top-2.5 z-40 h-[50px] rotate-180 self-center max-md:h-8",
              slots === 2 && seat === 1 && "-bottom-2.5 top-auto",
              slots === 3 && seat === 2 && "-bottom-2.5 top-auto",
              ((slots === 4 && seat === 2) || seat === 3) &&
                "-bottom-2.5 top-auto",
              playerMode === "2vs2" && seat === 1 && "-bottom-2.5 top-auto",
              playerMode === "2vs2" && seat === 2 && "-top-2.5 bottom-auto",
              "max-md:bottom-auto max-md:top-0",
            )
          : "absolute -top-2.5 z-40 h-[50px] rotate-180 self-center max-md:h-8"
      }
    />
  );
};
