"use client";

import React from "react";
import { twMerge } from "tailwind-merge";

import Avatar from "@/app/battles/[id]/components/avatar";
import type {
  IBattleUser,
  ICaseBattle,
  ICaseSkin,
} from "@/features/battles/types";

interface PlayerStatsProps {
  user: IBattleUser;
  battle: ICaseBattle;
  lastRoundId: number;
  drops: ICaseSkin[];
  amountWon: number;
  seat: number;
  className?: string;
  isPostGame?: boolean;
}

const PlayerStats: React.FC<PlayerStatsProps> = ({
  user,
  battle,
  lastRoundId,
  drops,
  amountWon,
  seat,
  className,
  isPostGame,
}) => {
  const [totalWinnings, setTotalWinnings] = React.useState(0);

  React.useEffect(() => {
    if (!user || !drops) {
      setTotalWinnings(0);
      return;
    }

    if (isPostGame || battle.state === "FINISHED") {
      setTotalWinnings(amountWon);
      return;
    }

    if (battle.state === "PLAYING") {
      const winnings = drops
        .slice(0, lastRoundId)
        .reduce((total, drop) => total + drop.price, 0);
      setTotalWinnings(winnings);
    } else {
      const winnings = drops.reduce((total, drop) => total + drop.price, 0);
      setTotalWinnings(winnings);
    }
  }, [user, drops, battle.state, lastRoundId]);

  const hasLost = battle.state === "FINISHED" && amountWon === 0;

  return (
    <div
      className={twMerge(
        hasLost && "opacity-50",
        className,
        "w-full flex flex-col",
      )}
    >
      {/* User Avatar Header */}
      <div className="flex w-full items-center rounded-t bg-dark-1 p-3 max-md:px-0 max-md:py-2">
        <Avatar
          user={user.id.includes("empty") ? undefined : user}
          totalWon={totalWinnings}
          seat={seat}
          playerMode={battle.playerMode}
          isPostGame={isPostGame}
        />
      </div>
    </div>
  );
};

export default PlayerStats;
