"use client";

import { Trans } from "@lingui/react/macro";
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
          "flex size-full flex-col items-center gap-3 rounded bg-dark-1 max-md:pb-0 max-md:!justify-between md:flex-row md:justify-start md:px-3 py-2",
          isUserEmpty && "max-md:justify-start",
          playerMode === "THREE_V_THREE" && "md:flex-col !py-0 !px-0",
        ),
      )}
    >
      <>
        <div
          className={cn(
            "flex w-full gap-3 flex-col items-center md:flex-row",
            playerMode === "THREE_V_THREE" &&
              "justify-center items-center px-3 pt-3 pb-1",
          )}
        >
          <Image
            src={
              user.avatar ||
              `https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`
            }
            alt="Avatar"
            className={cn(
              "size-full h-8 w-8 rounded-lg border",
              user && playerModeToColor,
            )}
            width={32}
            height={32}
          />

          <div
            className={cn(
              "flex flex-col items-center gap-2 truncate max-md:w-full md:flex-row",
              playerMode === "THREE_V_THREE" && "justify-between",
            )}
          >
            {!isUserEmpty && (
              <LevelArea
                level={XpToLevel(user.xp || 0)}
                rank={isBot ? "Gladiator" : user.currentLevel.Tier}
                role={isBot ? "BOT" : user.role}
              />
            )}

            <span
              className={
                "w-full truncate text-ellipsis text-xs font-semibold text-white max-md:px-2 max-md:text-center md:justify-start md:text-sm"
              }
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

        <div
          className={cn(
            "inline-flex items-center gap-1.5 leading-none px-1.5 py-1 md:rounded max-md:w-[100%] max-md:py-2 justify-center rounded-b",
            playerMode === "THREE_V_THREE" && "w-full h-8",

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
    </div>
  );
};

export default PlayerStats;
