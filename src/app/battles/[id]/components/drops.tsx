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

    return drops.reduce((total, drop) => total + drop.price, 0);
  }, [drops, user]);

  // Generate array of items to display
  const displayItems = useMemo(() => {
    return Array.from({ length: totalRounds }, (_, index) => {
      return drops[index];
    });
  }, [totalRounds, drops]);

  // Check if user lost (no winnings when isEnded)
  const hasLost = battle.state === "FINISHED" && amountWon === 0;

  return (
    <div className={twMerge(hasLost && "opacity-50", className)}>
      {/* User Avatar Header */}
      <div className="flex h-16 w-full items-center justify-start rounded-t-md bg-dark-secondary px-2">
        <Avatar
          user={user.id.includes("empty") ? undefined : user}
          totalWon={totalWinnings}
          seat={seat}
        />
      </div>

      {/* Items Grid */}
      <div className="mt-2 grid grid-cols-drops gap-2 last-odd:col-span-full">
        {displayItems.map((drop, index) => {
          if (!drop) return null;

          return <ItemCard key={index} item={drop} />;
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
