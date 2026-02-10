"use client";

import { Trans } from "@lingui/react/macro";
import Image from "next/image";
import React, { useMemo } from "react";

import AnimatedNumber from "@/components/animated-number";
import { LevelArea } from "@/components/level-area";
import { BattlePlayerMode, BattleStates } from "@/features/battles/constants";
import type { DetailedBattleUserInterface } from "@/features/battles/types";
import { cn } from "@/lib/utils";
import botToName from "@/utils/bot-to-name";
import { XpToLevel } from "@/utils/xp-to-level";

import UserAvatar from "@/components/user-avatar";
import { getPlayerModeColor } from "../../../utils/color-utils";

const botColors = [
  "bg-[#DA292C] text-light-1",
  "bg-[#4C7FFF] text-[#183B93]",
  "bg-[#FFFFFF] text-[#4E4E4E]",
  "bg-[#D96BC5] text-[#722D78]",
  "bg-[#03462B] text-[#57C5A6]",
  "bg-[#B2FF53] text-[#334720]",
];

interface PlayerStatsProps {
  user: DetailedBattleUserInterface;
  seat: number;
  className?: string;
  playerMode: BattlePlayerMode;
  amount: {
    amount: number;
    type: "coins" | "percentage";
  };
  state: string;
}

const PlayerStats: React.FC<PlayerStatsProps> = ({
  user,
  seat,
  amount,
  playerMode,
  className,
  state,
}) => {
  const [playerModeToColor] = useMemo(() => {
    return [
      getPlayerModeColor(playerMode, seat),
      // getPriceColor(playerMode, seat),
    ];
  }, [playerMode, seat]);

  const isUserEmpty = useMemo(() => user.isEmpty === true, [user]);
  const isBot = useMemo(() => user.isBot === true, [user]);

  return (
    <div
      className={cn(
        "sticky z-50 md:justify-center top-0 flex flex-col h-full items-center rounded-t-lg bg-dark-1 max-md:!justify-between md:flex-row md:px-4 py-3",
        isUserEmpty && "max-md:justify-start",
        playerMode === BattlePlayerMode.THREE_V_THREE &&
          seat >= 3 &&
          "max-md:mt-12",
        playerMode === BattlePlayerMode.THREE_V_THREE &&
          "md:flex-col !py-0.5 !pb-2",
        playerModeToColor,
        playerMode === BattlePlayerMode.TWO_V_TWO &&
          (seat === 0 || seat === 2 ? "!rounded-r-none" : "!rounded-l-none"),
        playerMode === BattlePlayerMode.THREE_V_THREE &&
          seat % 3 === 0 &&
          "!rounded-r-none",
        playerMode === BattlePlayerMode.THREE_V_THREE &&
          seat % 3 === 1 &&
          "!rounded-l-none !rounded-r-none",
        playerMode === BattlePlayerMode.THREE_V_THREE &&
          seat % 3 === 2 &&
          "!rounded-l-none",
        className,
      )}
    >
      <>
        <div
          className={cn(
            "flex w-full flex-col items-center md:flex-row gap-1",
            playerMode === BattlePlayerMode.THREE_V_THREE &&
              "justify-center items-center px-3 py-2",
          )}
        >
          {!isUserEmpty ? (
            <UserAvatar
              imageSrc={user.avatar}
              alt={isBot ? botToName(seat) : user.username || "User Avatar"}
              className={cn(
                "size-full h-6 w-6 rounded-full bg-dark-2 text-light-1",
                isBot && botColors[seat % botColors.length],
              )}
              size={24}
              facehashSize={18}
            />
          ) : (
            <div className="flex size-6 shrink-0 aspect-square items-center ring-2 mr-1 ring-dark-1 justify-center rounded-full bg-dark-4 select-none">
              <span className="text-base font-semibold text-light-4">?</span>
            </div>
          )}

          <div
            className={cn(
              "flex flex-col items-center truncate max-md:w-full md:flex-row gap-1",
              playerMode === BattlePlayerMode.THREE_V_THREE &&
                "justify-between",
            )}
          >
            {!isUserEmpty && (
              <LevelArea
                level={XpToLevel(user.xp || 0)}
                rank={isBot ? "Iron" : user.currentLevel.tier}
                role={isBot ? "BOT" : user.role}
              />
            )}

            <span
              className={cn(
                "w-full truncate text-ellipsis text-xs font-medium text-light-1 max-md:px-2 max-md:text-center md:justify-start md:text-sm",
                isUserEmpty && "text-light-3",
              )}
            >
              {isUserEmpty ? (
                <Trans id="battle.waiting">Waiting</Trans>
              ) : isBot ? (
                botToName(seat)
              ) : (
                user.username || (
                  <Trans id="battle.unknown_user">Unknown User</Trans>
                )
              )}
            </span>
          </div>
        </div>
        {!isUserEmpty && (
          <span
            className={cn(
              "inline-flex items-center font-bold gap-1 text-white",
              state === BattleStates.FINISHED && "text-green-5",
            )}
          >
            <AnimatedNumber
              value={amount.amount}
              className="text-sm"
              showCoins={amount.type === "coins"}
            />
            {amount.type === "percentage" && (
              <span className="text-xs ">%</span>
            )}
          </span>
        )}
      </>
    </div>
  );
};

export default PlayerStats;
