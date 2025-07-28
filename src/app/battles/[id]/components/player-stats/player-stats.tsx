"use client";

import Image from "next/image";
import React, { useMemo } from "react";

import AnimatedNumber from "@/components/animated-number";
import { LevelArea } from "@/components/level-area";
import type { EBattlePlayerMode } from "@/features/battles/constants";
import type { DetailedBattleUserInterface } from "@/features/battles/types";
import { cn } from "@/lib/utils";
import botToName from "@/utils/bot-to-name";
import { XpToLevel } from "@/utils/xp-to-level";

import { getPlayerModeColor, getPriceColor } from "../../../utils/color-utils";

interface PlayerStatsProps {
  user: DetailedBattleUserInterface;
  seat: number;
  className?: string;
  playerMode: EBattlePlayerMode;
  amount: {
    amount: number;
    type: "coins" | "percentage";
  };
}

const PlayerStats: React.FC<PlayerStatsProps> = ({
  user,
  seat,
  amount,
  playerMode,
}) => {
  const [playerModeToColor, priceColor] = useMemo(() => {
    return [
      getPlayerModeColor(playerMode, seat),
      getPriceColor(playerMode, seat),
    ];
  }, [playerMode, seat]);

  const isUserEmpty = useMemo(() => user.isEmpty === true, [user]);
  const isBot = useMemo(() => user.isBot === true, [user]);

  return (
    <div
      className={cn(
        cn(
          "flex size-full flex-col items-center gap-3 rounded border border-light-5 bg-dark-1 max-md:pb-0 max-md:justify-between md:flex-row md:justify-start md:px-3 py-2",
          isUserEmpty && "max-md:justify-start",
        ),
      )}
    >
      {isUserEmpty ? (
        <>
          <Image
            src={`https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`}
            alt="Avatar"
            className={cn("h-8 w-8 rounded border-1 border-light-5  ")}
            width={32}
            height={32}
          />
          <div
            className={
              "w-full text-ellipsis text-sm font-medium text-light-3 max-md:text-center"
            }
          >
            Waiting for player...
          </div>
        </>
      ) : (
        <>
          <Image
            src={
              user.avatar ||
              `https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`
            }
            alt="Avatar"
            className={cn(
              "size-full h-8 w-8 rounded-lg",
              user && playerModeToColor,
            )}
            width={32}
            height={32}
          />

          <div className="flex w-full flex-col items-center gap-1.5 truncate md:flex-row">
            <LevelArea
              level={XpToLevel(user.xp || 0)}
              rank={isBot ? "Gladiator" : user.currentLevel.Tier}
              role={isBot ? "BOT" : user.role}
              useRank
              size={"sm"}
              className="w-10"
            />

            <span
              className={
                "w-full truncate text-ellipsis text-xs font-medium text-white max-md:px-2 max-md:text-center md:justify-start md:text-sm"
              }
            >
              {isBot ? botToName(seat) : user.username}
            </span>
          </div>

          <div
            className={cn(
              "inline-flex items-center gap-1.5 leading-none px-1.5 py-1 md:rounded max-md:w-[100%] max-md:py-2 justify-center rounded-b",
              priceColor,
            )}
          >
            <AnimatedNumber
              value={amount.amount}
              showCoins={amount.type === "coins"}
            />
            {amount.type === "percentage" && <p className="text-xs ">%</p>}
          </div>
        </>
      )}
    </div>
  );
};

export default PlayerStats;
