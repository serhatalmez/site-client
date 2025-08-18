import Image from "next/image";

import type { FeedItem } from "@/features/landing/types";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
interface WinsFeedItemCardProps {
  item: FeedItem;
  children: React.ReactNode;
}

const ItemTypeToClass: Record<string, string> = {
  COINS: "bg-yellow-4 border-[#E4A50C]/30",
  SKINS: "bg-[#1A1E3A] border-[#282F65]",
  MINES: "bg-green-4 border-[#71E42A]/20",
  BAIT: "bg-red-4 border-[#B14141]/30",
  BLACK: "bg-dark-1 border-light-5",
  GOLD: "bg-yellow-4 border-[#E4A50C]/30",
};

const WinsFeedItemCard = ({ item, children }: WinsFeedItemCardProps) => {
  return (
    <div
      className={cn(
        "flex gap-2.5 h-16 min-w-52 items-center rounded-lg border-2 p-3",
        ItemTypeToClass[item.kind],
      )}
    >
      <div className="flex items-center justify-center">{children}</div>
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-1">
          <Image
            className={"h-[9px] min-w-[8px]"}
            src={`/assets/${item.user.currentTier.toLowerCase()}.webp`}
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
