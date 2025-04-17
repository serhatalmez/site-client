"use client";

import React, { useMemo } from "react";
import { twMerge } from "tailwind-merge";

import Avatar from "@/app/battles/[id]/components/avatar";
import ItemCard from "@/app/battles/components/item-card";
import type {
  IBattleUser,
  ICaseBattle,
  ICaseSkin,
} from "@/features/battles/types";

interface DropsProps {
  user: IBattleUser;
  battle: ICaseBattle;
  totalRounds: number;
  drops: ICaseSkin[];
  amountWon: number;
  seat: number;
  className?: string;
}

const Drops: React.FC<DropsProps> = ({
  user,
  battle,
  totalRounds,
  drops,
  amountWon,
  seat,
  className,
}) => {
  // Calculate total winnings for current user
  const totalWinnings = useMemo(() => {
    if (!user || !drops) return 0;

    if (battle.state === "PLAYING") {
      return drops
        .slice(0, drops.length - 1)
        .reduce((total, drop) => total + drop.price, 0);
    }

    return drops.reduce((total, drop) => total + drop.price, 0);
  }, [drops, user, battle.state]);

  // Generate array of items to display
  const displayItems = useMemo(() => {
    return Array.from({ length: totalRounds }, (_, index) => {
      if (battle.state === "PLAYING") {
        return drops.length - 1 === index ? undefined : drops[index];
      }

      return drops[index];
    });
  }, [totalRounds, drops, battle.state]);

  // Check if user lost (no winnings when isEnded)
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
      <div className="flex items-center w-full p-3 rounded-t bg-dark-1 max-md:py-2 max-md:px-0">
        <Avatar
          user={user.id.includes("empty") ? undefined : user}
          totalWon={totalWinnings}
          seat={seat}
          playerMode={battle.playerMode}
        />
      </div>

      {/* Items Grid */}
      <div className="relative grid justify-between w-full gap-3 mt-3 overflow-hidden grid-cols-drops last-odd:col-span-full max-md:grid-cols-mobile-drops">
        {displayItems.map((drop, index) => {
          return <ItemCard key={index} item={drop} orientation="vertical" />;
        })}
      </div>
    </div>
  );
};

// Memoize the entire component to prevent unnecessary re-renders
export default React.memo(Drops, (prevProps, nextProps) => {
  // Custom comparison for props to determine if re-render is needed
  return (
    prevProps.battle.state === nextProps.battle.state &&
    prevProps.totalRounds === nextProps.totalRounds &&
    prevProps.user.id === nextProps.user.id &&
    JSON.stringify(prevProps.drops) === JSON.stringify(nextProps.drops)
  );
});
