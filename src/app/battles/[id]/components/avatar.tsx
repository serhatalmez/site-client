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
    <div className="flex size-full items-center gap-4 px-1 text-white">
      <div
        className={twMerge(
          "flex items-center gap-2 relative justify-end w-full h-full",
          reverse ? "md:flex-row-reverse" : "flex-row",
        )}
      >
        <div className="flex items-center justify-between rounded bg-gray-main">
          {user?.displayName ? (
            <Image
              src={
                user.avatar
                  ? user.avatar
                  : `https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`
              }
              alt="Avatar"
              className="size-10 rounded"
              width={128}
              height={128}
            />
          ) : (
            <div className="relative flex size-10 items-center justify-center overflow-hidden rounded border border-gray-b">
              <Loader2 className="size-4 animate-spin text-foreground" />
            </div>
          )}
        </div>
        <div className="relative flex size-full items-center justify-between">
          <div className="flex h-10 items-center justify-start gap-2">
            <span
              className={twMerge(
                "truncate max-w-40 text-lg",
                user?.displayName ? "text-white" : "text-foreground",
              )}
            >
              {user?.isBot
                ? botToName(seat)
                : user?.displayName || "Waiting for player..."}
            </span>

            {user?.displayName && (
              <LevelArea
                level={XpToLevel(user?.xp || 0)}
                rank={user?.isBot ? "Gladiator" : user?.currentLevel?.Tier}
                role={user?.isBot ? "BOT" : user?.role}
                useRank
                size="sm"
              />
            )}
          </div>

          {user?.displayName && (
            <div
              className={twMerge(
                "flex items-center gap-1.5",
                reverse ? "md:justify-end" : "justify-start",
              )}
            >
              <Icons.Coin className="size-5" />
              <div className="text-lg">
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
