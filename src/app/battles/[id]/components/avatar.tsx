import { Loader2 } from "lucide-react";
import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

import AnimatedNumber from "@/components/animated-number";
import { LevelArea } from "@/components/level-area";
import { Icons } from "@/constants/icons";
import type { IBattleUser } from "@/features/battles/types";
import { XpToLevel } from "@/utils/xp-to-level";

const Avatar: React.FC<AvatarProps> = ({ user, totalWon, seat, reverse }) => {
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

  return (
    <div className="flex size-full items-center gap-4 px-1 text-white ">
      <div
        className={twMerge(
          "flex items-center gap-2 relative w-full h-full ",
          reverse ? "md:flex-row-reverse" : "flex-row",
        )}
      >
        {/* Content wrapper with strict width controls */}
        <div className="flex h-8 w-full items-center gap-3 max-md:h-32 max-md:flex-col">
          {/* Avatar - fixed width */}
          <div className="flex shrink-0 items-center justify-between rounded bg-gray-main">
            {user?.displayName ? (
              <Image
                src={
                  user.avatar
                    ? user.avatar
                    : `https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`
                }
                alt="Avatar"
                className="size-full max-h-8 min-h-8 min-w-8 max-w-8 rounded"
                width={128}
                height={128}
              />
            ) : (
              <div className="relative flex size-10 items-center justify-center overflow-hidden rounded border border-gray-b">
                <Loader2 className="size-4 animate-spin text-foreground" />
              </div>
            )}
          </div>
          {/* Calculate space for AnimatedNumber + add buffer */}
          <div className="flex grow items-center gap-3 max-md:flex-col">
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
                "truncate max-md:max-w-16 font-medium text-sm block w-full",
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
                "flex-shrink-0 flex items-center gap-1.5 bg-white/20 py-1 px-2 rounded",
                reverse ? "md:justify-end" : "justify-start",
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
}

export default Avatar;
