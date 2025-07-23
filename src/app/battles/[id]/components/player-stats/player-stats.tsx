"use client";

import Image from "next/image";
import React, { useMemo } from "react";

import AnimatedNumber from "@/components/animated-number";
import { LevelArea } from "@/components/level-area";
import type { EBattlePlayerMode } from "@/features/battles/constants";
import { BattleStates } from "@/features/battles/constants";
import type {
  CaseSkinInterface,
  DetailedBattleUserInterface,
} from "@/features/battles/types";
import { cn } from "@/lib/utils";
import botToName from "@/utils/bot-to-name";
import { XpToLevel } from "@/utils/xp-to-level";

import { getPlayerModeColor, getPriceColor } from "../../../utils/color-utils";
interface PlayerStatsProps {
  user: DetailedBattleUserInterface;
  currentBattleState: BattleStates;
  lastRoundId: number;
  drops: CaseSkinInterface[] | null;
  amountWon: () => number;
  seat: number;
  className?: string;
  isPostGame?: boolean;
  playerMode: EBattlePlayerMode;
}

const PlayerStats: React.FC<PlayerStatsProps> = ({
  user,
  currentBattleState,
  lastRoundId,
  drops,
  amountWon,
  seat,
  className,
  isPostGame,
  playerMode,
}) => {
  const [totalWinnings, setTotalWinnings] = React.useState(0);

  React.useEffect(() => {
    if (!user || !drops) {
      setTotalWinnings(0);
      return;
    }

    if (isPostGame || currentBattleState === BattleStates.FINISHED) {
      const amount = amountWon();
      setTotalWinnings(amount);
      return;
    }

    if (currentBattleState === BattleStates.PLAYING) {
      const winnings = drops
        .slice(0, lastRoundId)
        .reduce((total, drop) => total + drop?.price, 0);
      setTotalWinnings(winnings);
    } else {
      const winnings = drops.reduce((total, drop) => total + drop?.price, 0);
      setTotalWinnings(winnings);
    }
  }, [currentBattleState, lastRoundId, isPostGame]);

  const [playerModeToColor, priceColor] = useMemo(() => {
    return [
      getPlayerModeColor(playerMode, seat),
      getPriceColor(playerMode, seat),
    ];
  }, [playerMode, seat]);

  const hasLost = false; //  = battle.state === BattleSates.FINISHED && amountWon === 0;

  const isUserEmpty = useMemo(() => user.isEmpty === true, [user]);
  const isBot = useMemo(() => user.isBot === true, [user]);

  if (isUserEmpty) {
    return (
      <div className="flex size-full items-center rounded-md bg-dark-1 px-0 pb-0 pt-2 md:p-2">
        <div className="flex h-32 w-full flex-col items-center justify-start gap-2 rounded-md md:h-8 md:flex-row">
          <Image
            src={`https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`}
            alt="Avatar"
            className={cn("h-8 w-8 rounded border-[1px] border-light-5  ")}
            width={32}
            height={32}
          />
          <div
            className={cn(
              "justify-center md:justify-start flex text-foreground overflow-hidden text-ellipsis font-small text-sm md:font-medium md:text-md w-full text-center",
            )}
          >
            Waiting for player...
          </div>
        </div>
      </div>
    );
  }

  const shouldShowCoin = isPostGame ? false : true;

  return (
    <div className="flex size-full items-center rounded-md bg-dark-1 px-0 pb-0 pt-2 md:p-2 ">
      <div className="flex h-32 w-full flex-col items-center gap-3 rounded-md max-md:justify-between md:h-8 md:flex-row md:justify-start">
        <Image
          src={
            user.avatar ||
            `https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`
          }
          alt="Avatar"
          className={cn(
            "size-full h-8 w-8 rounded border",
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
            "inline-flex items-center gap-1 px-1 h-8 md:h-6 md:rounded-md md:w-auto w-[100%] justify-center rounded-b-md",
            priceColor,
          )}
        >
          <AnimatedNumber value={totalWinnings} showCoins={shouldShowCoin} />
          {!shouldShowCoin && <p className="text-xs ">%</p>}
        </div>
      </div>
    </div>
  );
};

export default PlayerStats;
