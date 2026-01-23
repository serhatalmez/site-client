"use client";

import { Trans } from "@lingui/react/macro";
import Image from "next/image";
import React, { useMemo } from "react";

import AnimatedNumber from "@/components/animated-number";
import { LevelArea } from "@/components/level-area";
import { BattlePlayerMode } from "@/features/battles/constants";
import type { DetailedBattleUserInterface } from "@/features/battles/types";
import { cn } from "@/lib/utils";
import botToName from "@/utils/bot-to-name";
import { XpToLevel } from "@/utils/xp-to-level";

import { getPlayerModeColor, getPriceColor } from "../../../utils/color-utils";

interface PlayerStatsProps {
  user: DetailedBattleUserInterface;
  seat: number;
  className?: string;
  playerMode: BattlePlayerMode;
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
  className,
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
          "relative flex size-full flex-col items-center gap-2 rounded-t-lg bg-dark-1 max-md:pb-0 max-md:!justify-between md:flex-row md:justify-start md:px-4 py-3",
          isUserEmpty && "max-md:justify-start",
          playerMode === BattlePlayerMode.THREE_V_THREE &&
            "md:flex-col !py-0 !pb-2",
          playerModeToColor,
          playerMode === BattlePlayerMode.TWO_V_TWO &&
            (seat === 0 || seat === 2 ? "rounded-r-none" : "rounded-l-none"),
          playerMode === BattlePlayerMode.THREE_V_THREE &&
            seat % 3 === 0 &&
            "rounded-r-none",
          playerMode === BattlePlayerMode.THREE_V_THREE &&
            seat % 3 === 1 &&
            "rounded-l-none rounded-r-none",
          playerMode === BattlePlayerMode.THREE_V_THREE &&
            seat % 3 === 2 &&
            "rounded-l-none",
        ),
        className,
      )}
    >
      <>
        <div
          className={cn(
            "flex w-full gap-1 flex-col items-center md:flex-row",
            playerMode === "THREE_V_THREE" &&
              "justify-center items-center px-3 pt-3 pb-1",
          )}
        >
          {!isUserEmpty && (
            <Image
              src={
                user.avatar ||
                `https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`
              }
              alt="Avatar"
              className={"size-full h-6 w-6 rounded-full"}
              width={32}
              height={32}
            />
          )}

          <div
            className={cn(
              "flex flex-col items-center gap-1 truncate max-md:w-full md:flex-row",
              playerMode === "THREE_V_THREE" && "justify-between",
            )}
          >
            {!isUserEmpty && (
              <LevelArea
                level={XpToLevel(user.xp || 0)}
                rank={isBot ? "Gladiator" : user.currentLevel.Tier}
                role={isBot ? "BOT" : user.role}
                size={"sm"}
              />
            )}

            <span
              className={cn(
                "w-full truncate text-ellipsis text-xs font-medium text-light-1 max-md:px-2 max-md:text-center md:justify-start md:text-sm",
                isUserEmpty && "text-light-3",
              )}
            >
              {isUserEmpty ? (
                <Trans id="battle.waiting_for_player">Waiting for player</Trans>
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
              "inline-flex items-center text-medium gap-1 text-white",
              priceColor,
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
