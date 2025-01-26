import type { EBattlePlayerMode } from "@/features/battles/constants";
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
  amountWon,
}: SpinnerUserDetailsProps) => {
  return (
    <div className="absolute !left-4 !top-4 bg-dark-secondary/60">
      <Avatar user={user} seat={seat} totalWon={amountWon} />
    </div>
  );
};
