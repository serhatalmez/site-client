import Image from "next/image";

import {
  ItemTypeToClass,
  SkinColorToClass,
} from "@/features/landing/constants";
import type { FeedItem } from "@/features/landing/types";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
interface WinsFeedItemCardProps {
  item: FeedItem;
  children: React.ReactNode;
}

const WinsFeedItemCard = ({ item, children }: WinsFeedItemCardProps) => {
  return (
    <div
      className={cn(
        "flex gap-2.5 h-16 min-w-52 items-center rounded-lg border-2 p-3 animate-in slide-in-from-left-5 duration-500",
        item.kind !== "SKINS"
          ? ItemTypeToClass[
              item.gameType === "ROULETTE"
                ? item.rouletteColor || "RED"
                : item.gameType || "COINS"
            ]
          : SkinColorToClass[item.items[0].colorKey || "GRAY"].background,
      )}
      style={{
        animation: "scaleIn 0.5s ease-out",
      }}
    >
      <div className="flex items-center justify-center">{children}</div>
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-1">
          <Image
            className={"h-[9px] min-w-[8px]"}
            src={
              item.user.username === "Bot"
                ? `/assets/gladiator.webp`
                : `/assets/${item.user.currentTier.toLowerCase()}.webp`
            }
            alt={item.user.currentTier}
            width={8}
            height={9}
          />
          <span className="text-xs font-semibold text-light-2">
            {item.user.username}
          </span>
        </div>
        <span className="flex items-center gap-1 text-xs font-bold text-light-1">
          <Coin className="inline size-3" />
          {item.kind === "COINS" ? item.amount : (item.items[0]?.price ?? 0)}
        </span>
      </div>
    </div>
  );
};

export default WinsFeedItemCard;
