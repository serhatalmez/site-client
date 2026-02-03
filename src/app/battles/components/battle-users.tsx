import { i18n } from "@lingui/core";
import { memo, useMemo } from "react";

import {
  BattleModeColors,
  BattleModeIcons,
  BattleModeTexts,
  BattlePlayerMode,
} from "@/features/battles/constants";
import type {
  CaseBattleInterface,
  DetailedBattleUserInterface,
} from "@/features/battles/types";
import { cn } from "@/lib/utils";

import { getBattleMode } from "../utils/get-battle-mode";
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
    const mode = getBattleMode(battle);

    const Icon = BattleModeIcons[mode as keyof typeof BattleModeIcons];
    const colorText = BattleModeColors[mode as keyof typeof BattleModeColors];

    const modeTextConfig =
      BattleModeTexts[mode as keyof typeof BattleModeTexts];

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
      <div className="flex flex-col gap-2 items-center justify-center w-full">
        <div className="flex items-center justify-center gap-2 md:gap-4">
          <div className={cn("inline-flex items-center gap-2", colorText)}>
            <Icon className="size-3.5" />
            <span className="font-semibold text-sm capitalize text-white">
              {i18n._(modeTextConfig.label)}
            </span>
          </div>

          <BattleBadges
            battle={battle}
            className="flex items-center gap-1 md:gap-2"
          />
        </div>

        {/* Players section */}
        <div
          className={cn("flex items-center justify-center", {
            "[&>div]:-mx-1 [&>span]:mx-3":
              battle.userMode === BattlePlayerMode.THREE_V_THREE ||
              battle.userMode === BattlePlayerMode.TWO_V_TWO,
            "gap-2":
              battle.userMode !== BattlePlayerMode.THREE_V_THREE &&
              battle.userMode !== BattlePlayerMode.TWO_V_TWO,
          })}
        >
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
