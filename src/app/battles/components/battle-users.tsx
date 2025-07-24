import { memo, useMemo } from "react";

import {
  BattleModeColors,
  BattleModeIcons,
  EBattleMode,
  EBattlePlayerMode,
} from "@/features/battles/constants";
import type {
  CaseBattleInterface,
  DetailedBattleUserInterface,
} from "@/features/battles/types";
import { cn } from "@/lib/utils";

import BattleBadges from "./battle-badges";
import BattleUser from "./battle-user";

const BattleUsers = memo(
  ({
    battle,
    users,
    newSlots,
    isHistory,
  }: {
    battle: CaseBattleInterface;
    users: DetailedBattleUserInterface[];
    newSlots: number;
    isHistory?: boolean;
  }) => {
    const Icon =
      BattleModeIcons[battle.battleMode as keyof typeof BattleModeIcons];
    const colorText =
      BattleModeColors[battle.battleMode as keyof typeof BattleModeColors];
    const formattedUsers = useMemo(() => {
      return Array.from(
        { length: newSlots },
        (_, index) =>
          users.find((user) => user.seat === index) || {
            id: `empty-${index}`,
            seat: index,
          },
      ) as DetailedBattleUserInterface[];
    }, [users, newSlots]);

    if (!battle) return null;

    return (
      <div className="flex flex-col gap-4 md:gap-6">
        {/* Game mode and tags section */}
        <div className="flex items-center justify-start gap-2 md:gap-4">
          <div className={cn("flex items-center gap-2", colorText)}>
            {/* <Icon
                className={cn("size-4", isHistory && "text-[#5A6071]")}
              /> */}
            <span
              className={cn(
                "text-sm font-bold capitalize text-white md:text-base",
                isHistory && "text-[#5A6071]",
              )}
            >
              {battle.battleMode === EBattleMode.JACKPOT
                ? battle.userMode === EBattlePlayerMode.TWO_V_TWO
                  ? "Team"
                  : "Normal"
                : battle.battleMode.charAt(0).toUpperCase() +
                  battle.battleMode.slice(1).toLowerCase()}
            </span>
          </div>

          <BattleBadges
            battle={battle}
            className="flex items-center gap-1 md:gap-2"
          />
        </div>

        {/* Players section */}
        <div className="flex items-center gap-3">
          {formattedUsers.map((user, index) => (
            <BattleUser
              key={`battle-${battle.id}-avatar-${index}`}
              user={user}
              battle={battle}
              index={index}
              totalUsers={formattedUsers.length}
            />
          ))}
        </div>
      </div>
    );
  },
);

BattleUsers.displayName = "BattleUsers";
export default BattleUsers;
