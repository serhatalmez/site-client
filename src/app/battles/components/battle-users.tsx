import { Trans } from "@lingui/react";
import { memo, useMemo } from "react";

import {
  BattleModeColors,
  BattleModeIcons,
  BattleModeTexts,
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
      <div className="flex flex-col gap-4 md:gap-6">
        <div className="flex items-center justify-start gap-2 md:gap-4">
          <div className={cn("flex items-center gap-2", colorText)}>
            <Icon className={cn("size-3.5", isHistory && "text-[#5A6071]")} />
            <span
              className={cn(
                "text-sm font-semibold capitalize text-white md:text-base leading-none mb-0.5",
                isHistory && "text-[#5A6071]",
              )}
            >
              <Trans
                id={modeTextConfig.labelId}
                message={modeTextConfig.labelDefault}
              />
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
