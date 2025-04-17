import Image from "next/image";
import React, { useMemo } from "react";
import { twMerge } from "tailwind-merge";

import AnimatedNumber from "@/components/animated-number";
import { LevelArea } from "@/components/level-area";
import { Icons } from "@/constants/icons";
import {
  BattleTeamColors,
  EBattlePlayerMode,
} from "@/features/battles/constants";
import type { IBattleUser } from "@/features/battles/types";
import { cn } from "@/lib/utils";
import { XpToLevel } from "@/utils/xp-to-level";

const Avatar: React.FC<AvatarProps> = ({
  user,
  totalWon,
  seat,
  reverse,
  playerMode,
}) => {
  totalWon = totalWon || 0;

  const botToName = (seat: number) => {
    switch (seat) {
      case 1:
        return "Caesar";
      case 2:
        return "Doga";
      case 3:
        return "Viksy";
    }
  };

  const playerModeToColor = useMemo(() => {
    if (playerMode === EBattlePlayerMode.TWO_V_TWO) {
      switch (seat) {
        case 0:
          return BattleTeamColors[0];
        case 1:
          return BattleTeamColors[0];
        case 2:
          return BattleTeamColors[1];
        case 3:
          return BattleTeamColors[1];
      }
    } else {
      return BattleTeamColors[seat];
    }
  }, [seat, playerMode]);

  const priceColor = useMemo(() => {
    if (playerMode === EBattlePlayerMode.TWO_V_TWO) {
      switch (seat) {
        case 0:
          return "bg-green-2/20 text-green-2";
        case 1:
          return "bg-green-2/20 text-green-2";
        case 2:
          return "bg-yellow-2/20 text-yellow-2";
        case 3:
          return "bg-yellow-2/20 text-yellow-2";
      }
    } else {
      switch (seat) {
        case 0:
          return "bg-green-2/20 text-green-2";
        case 1:
          return "bg-yellow-2/20 text-yellow-2";
        case 2:
          return "bg-purple-1/20 text-purple-2";
        case 3:
          return "bg-red-2/20 text-red-2";
      }
    }
  }, [seat, playerMode]);

  return (
    <div className="flex items-center gap-4 px-1 text-white size-full ">
      <div
        className={twMerge(
          "flex items-center gap-2 relative w-full h-full ",
          reverse ? "md:flex-row-reverse" : "flex-row",
        )}
      >
        {/* Content wrapper with strict width controls */}
        <div className="flex items-center w-full h-8 gap-3 max-md:h-32 max-md:flex-col">
          {/* Avatar - fixed width */}
          <div className="flex items-center justify-between rounded-md shrink-0 bg-gray-main">
            {user?.displayName ? (
              <Image
                src={
                  user.avatar
                    ? user.avatar
                    : `https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`
                }
                alt="Avatar"
                className={cn(
                  "size-full max-h-8 min-h-8 min-w-8 max-w-8 rounded border ",
                  user && playerModeToColor,
                )}
                width={128}
                height={128}
              />
            ) : (
              <div className="flex items-center justify-center border rounded-md size-10 shrink-0 border-gray-secondary bg-dark-4">
                <span className="text-base font-semibold text-light-4">?</span>
              </div>
            )}
          </div>
          {/* Calculate space for AnimatedNumber + add buffer */}
          <div className="flex items-center w-full gap-3 md:truncate grow max-md:flex-col">
            {user?.displayName && (
              <div className="shrink-0">
                <LevelArea
                  level={XpToLevel(user?.xp || 0)}
                  rank={user?.isBot ? "Gladiator" : user?.currentLevel?.Tier}
                  role={user?.isBot ? "BOT" : user?.role}
                  useRank
                  size="sm"
                />
              </div>
            )}
            <span
              className={twMerge(
                "truncate font-medium text-sm inline-block max-md:w-16 ",
                user?.displayName ? "text-white" : "text-foreground",
              )}
            >
              {user?.isBot
                ? botToName(seat)
                : user?.displayName || "Waiting for player..."}
            </span>
          </div>

          {/* AnimatedNumber with fixed position and no flex influence */}
          {user?.displayName && (
            <div
              className={twMerge(
                "flex-shrink-0 flex items-center gap-1.5 bg-white/20 py-1 px-2 rounded max-md:w-full",
                reverse ? "md:justify-end" : "justify-start",
                priceColor,
              )}
            >
              <Icons.Coin className="size-4" />
              <div className="text-sm font-bold">
                <AnimatedNumber value={totalWon} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface AvatarProps {
  user?: IBattleUser;
  totalWon?: number;
  seat: number;
  reverse?: boolean;
  playerMode?: EBattlePlayerMode;
}

export default Avatar;
