import Image from "next/image";
import { memo, useMemo } from "react";

import { EBattleMode, EBattlePlayerMode } from "@/features/battles/constants";
import type {
  CaseBattleInterface,
  DetailedBattleUserInterface,
} from "@/features/battles/types";

interface BattleUserProps {
  user: DetailedBattleUserInterface;
  battle: CaseBattleInterface;
  index: number;
  totalUsers: number;
}

const BattleUser = memo(
  ({ user, battle, index, totalUsers }: BattleUserProps) => {
    const shouldShowVs = useMemo(() => {
      if (battle.battleMode === EBattleMode.GROUP) {
        return false;
      }
      if (battle.userMode === EBattlePlayerMode.TWO_V_TWO) {
        return index === 1;
      }
      if (battle.userMode === EBattlePlayerMode.THREE_V_THREE) {
        return index === 2;
      }
      return index < totalUsers - 1;
    }, [battle.battleMode, battle.userMode, index, totalUsers]);

    return (
      <>
        {!user.id.includes("empty") ? (
          <div className="size-10 shrink-0">
            <Image
              src={
                user.avatar ||
                `https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`
              }
              alt="Avatar"
              className="size-10 rounded-md border border-light-5"
              width={40}
              height={40}
              style={{ objectFit: "cover" }}
            />
          </div>
        ) : (
          <div className="flex size-10 shrink-0 items-center justify-center rounded-md border border-dark-1 bg-dark-4">
            <span className="text-base font-semibold text-light-5">?</span>
          </div>
        )}

        {shouldShowVs && (
          <span className="text-xs font-semibold text-light-2">VS</span>
        )}
      </>
    );
  },
);

BattleUser.displayName = "BattleUser";

export default BattleUser;
