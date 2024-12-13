import { twMerge } from "tailwind-merge";

import { Icons } from "@/constants/icons";
import type { EBattlePlayerMode } from "@/features/battles/constants";
import { BattlePlayerIsOnTop } from "@/features/battles/constants";

interface SpinnerSelectorProps {
  isEnded?: boolean;
  isPreparing: boolean;
  seat: number;
  playerMode?: EBattlePlayerMode;
}

export const SpinnerSelector = ({
  isEnded,
  isPreparing,
  seat,
  playerMode,
}: SpinnerSelectorProps) => {
  if (isEnded && isPreparing) return null;

  return (
    <Icons.SpinnerSelector
      className={
        playerMode
          ? twMerge(
              "absolute z-10 h-[50px] self-center max-md:h-8 max-md:!-top-2.5 max-md:rotate-180",
              BattlePlayerIsOnTop[playerMode][seat] === true
                ? "-top-2.5 rotate-180"
                : "md:-bottom-2.5",
            )
          : "absolute -top-2.5 z-40 h-[50px] rotate-180 self-center max-md:h-8"
      }
    />
  );
};
