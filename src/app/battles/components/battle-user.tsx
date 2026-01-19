import Image from "next/image";
import { memo, useMemo } from "react";

import { BattleMode, BattlePlayerMode } from "@/features/battles/constants";
import type {
  CaseBattleInterface,
  DetailedBattleUserInterface,
} from "@/features/battles/types";
import Battle from "@/icons/battles.svg";
import Group from "@/icons/battle_group.svg";

interface BattleUserProps {
  user: DetailedBattleUserInterface;
  battle: CaseBattleInterface;
  index: number;
  totalUsers: number;
}

const BattleUser = memo(
  ({ user, battle, index, totalUsers }: BattleUserProps) => {
    const Icon = battle.battleMode === BattleMode.GROUP ? Group : Battle;

    const shouldShowVs = useMemo(() => {
      if (battle.userMode === BattlePlayerMode.TWO_V_TWO) {
        return index === 1;
      }

      if (battle.userMode === BattlePlayerMode.THREE_V_THREE) {
        return index === 2;
      }

      return index < totalUsers - 1;
    }, [battle.battleMode, battle.userMode, index, totalUsers]);

    return (
      <>
        {!user.id.includes("empty") ? (
          <div
            className="size-8 shrink-0"
            style={{
              zIndex: 10 + index,
            }}
          >
            <Image
              src={
                user.avatar ||
                `https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`
              }
              alt="Avatar"
              className="size-8 rounded-full"
              width={40}
              height={40}
              style={{ objectFit: "cover" }}
            />
          </div>
        ) : (
          <div className="flex size-8 shrink-0 aspect-square items-center justify-center rounded-full bg-dark-4 select-none">
            <span className="text-base font-semibold text-light-4">?</span>
          </div>
        )}

        {shouldShowVs && (
          <span className="text-xs font-semibold text-light-4">
            <Icon />
          </span>
        )}
      </>
    );
  },
);

BattleUser.displayName = "BattleUser";

export default BattleUser;
