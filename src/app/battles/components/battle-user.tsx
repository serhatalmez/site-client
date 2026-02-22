import Image from "next/image";
import { memo, useMemo } from "react";

import UserAvatar from "@/components/user-avatar";
import { BattleMode, BattlePlayerMode } from "@/features/battles/constants";
import type {
  CaseBattleInterface,
  DetailedBattleUserInterface,
} from "@/features/battles/types";
import Group from "@/icons/battle_group.svg";
import Battle from "@/icons/battles.svg";
import botToName from "@/utils/bot-to-name";
import { isBot } from "next/dist/server/web/spec-extension/user-agent";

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
            <UserAvatar
              imageSrc={user.avatar}
              alt={user.isBot ? botToName(user.seat) : user.username}
              size={32}
              facehashSize={28}
              rounded="full"
              className="text-light-1 bg-dark-2"
            />
          </div>
        ) : (
          <div
            className="flex size-8 shrink-0 aspect-square items-center ring-2 ring-dark-1 justify-center rounded-full bg-dark-4 select-none"
            style={{ zIndex: 10 + index }}
          >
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
