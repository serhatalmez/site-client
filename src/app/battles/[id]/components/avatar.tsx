import Image from "next/image";
import React from "react";

import Loader from "@/app/battles/components/loader";
import AnimatedNumber from "@/components/animated-number";
import { LevelArea } from "@/components/level-area";
import { Icons } from "@/constants/icons";
import type { IBattleUser } from "@/features/battles/types";
import { XpToLevel } from "@/utils/xp-to-level";
import { Loader2 } from "lucide-react";
import { twMerge } from "tailwind-merge";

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
    <div className="flex items-center gap-4 text-white">
      <div
        className={twMerge(
          "flex items-center gap-2 relative justify-end",
          reverse ? "md:flex-row-reverse" : "flex-row",
        )}
      >
        <div className="flex items-center justify-between rounded-md">
          {user?.displayName ? (
            <Image
              src={
                user.avatar ? user.avatar : `/assets/v2/battle/bot-${seat}.webp`
              }
              alt="Avatar"
              className="size-10 rounded-md"
              width={48}
              height={48}
            />
          ) : (
            <div className="relative size-10 flex items-center justify-center rounded-md overflow-hidden border border-gray-b">
              <Loader2 className="size-4 text-white/40 animate-spin" />
            </div>
          )}
        </div>
        <div className="flex flex-col ml-auto">
          <div
            className={twMerge(
              "flex items-center justify-center gap-1.5",
              reverse ? "md:flex-row-reverse" : "flex-row",
            )}
          >
            <span
              className={twMerge(
                "truncate max-w-40",
                reverse ? "md:text-right" : "text-left",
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
                size="sm"
                useRank
              />
            )}
          </div>

          <div
            className={twMerge(
              "flex items-center font-thin gap-0.5 -mt-1 text-sm",
              reverse ? "md:justify-end" : "justify-start",
            )}
          >
            <Icons.Coin className="size-3" />
            <AnimatedNumber value={totalWon} />
          </div>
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
