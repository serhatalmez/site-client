import { twMerge } from "tailwind-merge";

import { EBattlePlayerMode } from "@/features/battles/constants";
import type { IBattleUser } from "@/features/battles/types";

import Avatar from "./avatar";

interface SpinnerUserDetailsProps {
  user?: IBattleUser;
  totalWon: number;
  seat: number;
  playerMode?: EBattlePlayerMode;
}

export const SpinnerUserDetails = ({
  user,
  totalWon,
  seat,
  playerMode,
}: SpinnerUserDetailsProps) => {
  if (!playerMode) return null;

  return (
    <div
      className={twMerge(
        "absolute bg-dark-secondary/60 max-md:-left-8 max-md:-top-2 max-md:bottom-0 max-md:right-0 max-md:scale-75",
        seat === 0 && "left-6 top-6",
        seat === 1 && "right-6 top-6",
        seat === 2 && "bottom-6 left-6",
        seat === 3 && "bottom-6 right-6",
        (playerMode === EBattlePlayerMode.TWO_V_TWO ||
          playerMode === EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE) &&
          seat === 1 &&
          "bottom-6 left-6 top-auto",
        (playerMode === EBattlePlayerMode.TWO_V_TWO ||
          playerMode === EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE) &&
          seat === 2 &&
          "bottom-auto left-auto right-6 top-6",
      )}
    >
      <Avatar user={user} total_won={totalWon} seat={seat} />
    </div>
  );
};
