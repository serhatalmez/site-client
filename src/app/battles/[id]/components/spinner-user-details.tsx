import { twMerge } from "tailwind-merge";

import type { EBattlePlayerMode } from "@/features/battles/constants";
import {
  BattlePlayerIsOnRight,
  BattlePlayerIsOnTop,
} from "@/features/battles/constants";
import type { IBattleUser } from "@/features/battles/types";

import Avatar from "./avatar";

interface SpinnerUserDetailsProps {
  user?: IBattleUser;
  seat: number;
  amountWon?: number;
  playerMode?: EBattlePlayerMode;
}

export const SpinnerUserDetails = ({
  user,
  seat,
  playerMode,
  amountWon,
}: SpinnerUserDetailsProps) => {
  if (!playerMode) return null;

  return (
    <div
      className={twMerge(
        "absolute bg-dark-secondary/60 max-md:!top-4 max-md:!left-4",
        BattlePlayerIsOnTop[playerMode][seat] === true ? "top-4" : "bottom-4",
        BattlePlayerIsOnRight[playerMode][seat] === true ? "right-4" : "left-4",
      )}
    >
      <Avatar
        user={user}
        seat={seat}
        totalWon={amountWon}
        reverse={BattlePlayerIsOnRight[playerMode][seat]}
      />
    </div>
  );
};
