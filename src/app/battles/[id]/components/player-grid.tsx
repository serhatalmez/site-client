"use client";

import Image from "next/image";
import React, { useMemo } from "react";

import AnimatedNumber from "@/components/animated-number";
import { LevelArea } from "@/components/level-area";
import ItemCard from "@/components/item-card";
import UserAvatar from "@/components/user-avatar";
import {
  BattlePlayerMode,
  BattleStates,
  BOT_COLORS,
} from "@/features/battles/constants";
import type {
  DetailedBattleUserInterface,
  CaseSkinInterface,
} from "@/features/battles/types";
import { cn } from "@/lib/utils";
import botToName from "@/utils/bot-to-name";
import { getPlayerModeColor } from "../../utils/color-utils";
import { CoinDisplayer } from "@/components/coin-displayer";
import DisplayUser from "@/components/display-user";
import { XpToLevel } from "@/utils/xp-to-level";
import { Trans } from "@lingui/react/macro";

interface PlayerGridProps {
  users: DetailedBattleUserInterface[];
  battle: {
    userMode: BattlePlayerMode;
    state: string;
  };
  filledDrops: CaseSkinInterface[][];
  totalRounds: number;
  activeRound: number;
  getPlayerAmountWon: (userId: string) => {
    amount: number;
    type: "coins" | "percentage";
  };
  isMobileTeamView?: boolean;
}

const DROP_COLUMNS = {
  [BattlePlayerMode.ONE_V_ONE]: "md:grid-cols-3 grid-cols-2",
  [BattlePlayerMode.ONE_V_ONE_V_ONE]: "md:grid-cols-1 grid-cols-2",
  [BattlePlayerMode.TWO_V_TWO]: "md:grid-cols-2 grid-cols-1",
  [BattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: "md:grid-cols-2 grid-cols-1",
  [BattlePlayerMode.THREE_V_THREE]: "grid-cols-1",
};

interface PlayerCardProps {
  user: DetailedBattleUserInterface;
  battle: PlayerGridProps["battle"];
  seat: number;
  amount: ReturnType<PlayerGridProps["getPlayerAmountWon"]>;
  drops: CaseSkinInterface[];
  totalRounds: number;
  activeRound: number;
  containerClass: string;
}

const PlayerCard = React.memo(
  ({
    user,
    battle,
    amount,
    drops,
    seat,
    totalRounds,
    activeRound,
    containerClass,
  }: PlayerCardProps) => {
    const isUserEmpty = user.isEmpty === true;
    const isBot = user.isBot === true;
    const playerModeToColor = useMemo(
      () => getPlayerModeColor(battle.userMode, user.seat),
      [battle.userMode, user.seat],
    );

    const computedDrops = useMemo(() => {
      return Array.from({ length: totalRounds }, (_, index) => {
        if (!drops) return undefined;
        const drop = drops[index];
        const isFinished = battle.state === BattleStates.FINISHED;
        const isPastRound =
          battle.state === BattleStates.PLAYING && activeRound - 1 !== index;

        const shouldShow = isFinished || isPastRound;
        if (!shouldShow || !drop?.color) return undefined;
        return drop;
      });
    }, [drops, totalRounds, battle.state, activeRound]);

    return (
      <div key={`player-${user.id}`} className={containerClass}>
        {/* Player Stats */}
        <div
          className={cn(
            "sticky z-50 md:justify-center top-0 flex flex-col items-center rounded-t-lg bg-dark-1 max-md:justify-between! md:flex-row md:px-4 py-3",
            isUserEmpty && "max-md:justify-start",
            battle.userMode === BattlePlayerMode.THREE_V_THREE &&
              user.seat >= 3 &&
              "max-md:mt-12",
            battle.userMode === BattlePlayerMode.THREE_V_THREE &&
              "md:flex-col py-0.5! pb-2!",
            playerModeToColor,
            battle.userMode === BattlePlayerMode.TWO_V_TWO &&
              (user.seat === 0 || user.seat === 2
                ? "rounded-r-none!"
                : "rounded-l-none!"),
            battle.userMode === BattlePlayerMode.THREE_V_THREE &&
              user.seat % 3 === 0 &&
              "rounded-r-none!",
            battle.userMode === BattlePlayerMode.THREE_V_THREE &&
              user.seat % 3 === 1 &&
              "rounded-l-none! rounded-r-none!",
            battle.userMode === BattlePlayerMode.THREE_V_THREE &&
              user.seat % 3 === 2 &&
              "rounded-l-none!",
          )}
        >
          <div
            className={cn(
              "flex w-full flex-col items-center md:flex-row gap-2",
              battle.userMode === BattlePlayerMode.THREE_V_THREE &&
                "justify-center items-center px-3 py-2",
            )}
          >
            <UserAvatar
              imageSrc={user.avatar}
              alt={user.username || "User Avatar"}
              className={cn(
                "size-full h-6 w-6 rounded-full bg-dark-2 text-light-1",
              )}
              size={24}
              facehashSize={18}
            />

            <div
              className={cn(
                "flex flex-col items-center truncate max-md:w-full md:flex-row gap-1",
                battle.userMode === BattlePlayerMode.THREE_V_THREE &&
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
                  "truncate max-w-24 text-xs font-semibold text-light-1 max-md:px-2 max-md:text-center md:justify-start md:text-sm",
                  isUserEmpty && "text-light-3",
                )}
              >
                {isUserEmpty ? (
                  <Trans id="battle.waiting">Waiting</Trans>
                ) : (
                  user.username || (
                    <Trans id="battle.unknown_user">Unknown User</Trans>
                  )
                )}
              </span>
            </div>
          </div>

          {amount.type === "percentage" ? (
            <span className="font-bold text-light-1 inline-flex items-center text-xs gap-1">
              <CoinDisplayer
                amount={amount.amount}
                showCoin={false}
                size={"sm"}
              />
              %
            </span>
          ) : (
            <CoinDisplayer amount={amount.amount} size={"sm"} />
          )}
        </div>

        {/* Drops */}
        <div
          className={cn(
            "relative mt-0 grid h-fit w-full justify-between gap-2 overflow-hidden",
            DROP_COLUMNS[battle.userMode],
          )}
        >
          {computedDrops.map((item, index) => (
            <ItemCard key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    );
  },
);

PlayerCard.displayName = "PlayerCard";

export const PlayerGrid = ({
  users,
  battle,
  filledDrops,
  totalRounds,
  activeRound,
  getPlayerAmountWon,
  isMobileTeamView = false,
}: PlayerGridProps) => {
  const gridColsClass = isMobileTeamView
    ? battle.userMode === BattlePlayerMode.THREE_V_THREE
      ? "grid-cols-3"
      : "grid-cols-2"
    : "grid-cols-2";

  const containerClass = isMobileTeamView
    ? cn("grid w-full gap-0.5", gridColsClass)
    : cn(
        "flex flex-col w-full gap-0.5 relative",
        battle.userMode === BattlePlayerMode.TWO_V_TWO && "flex-1",
        battle.userMode === BattlePlayerMode.THREE_V_THREE && "flex-1",
      );

  return users.map((user, index) => (
    <PlayerCard
      key={user.id}
      seat={index}
      user={user}
      battle={battle}
      amount={getPlayerAmountWon(user.id)}
      drops={filledDrops[user.seat]}
      totalRounds={totalRounds}
      activeRound={activeRound}
      containerClass={containerClass}
    />
  ));
};
