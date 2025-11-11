import Image from "next/image";
import { useRouter } from "next/navigation";

import { getGameIcon } from "@/app/(csgold)/profile/components/bets";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Games } from "@/features/app/constants/games";
import {
  ItemTypeToClass,
  SkinColorToClass,
} from "@/features/landing/constants";
import type { FeedItem } from "@/features/landing/types";
import type { GameType } from "@/features/site/types";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";

interface WinsFeedItemCardProps {
  item: FeedItem;
  children: React.ReactNode;
  index: number;
}

const WinsFeedItemCard = ({ item, children, index }: WinsFeedItemCardProps) => {
  const router = useRouter();

  const handleGameRedirect = (gameType: GameType) => {
    const game = Games[gameType];

    if (game) {
      if (item.kind === "SKINS" && item.additionalInfo.gameType === "CASES") {
        router.push(`/cases/${item.additionalInfo.caseName}`);
        return;
      }
      if (
        item.kind === "SKINS" &&
        item.additionalInfo.gameType === "CASE_BATTLES"
      ) {
        router.push(`/battles/${item.additionalInfo.battleId}`);
        return;
      }

      router.push(game.routes[0]);
    }
  };

  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger
          onClick={() => handleGameRedirect(item.gameType as GameType)}
        >
          <div
            className={cn(
              "flex gap-2.5 h-[70px] min-w-52 items-center rounded-lg border-2 p-3 duration-300 ease-in-out animate-slide-in-bottom",
              item.kind !== "SKINS"
                ? ItemTypeToClass[
                    item.additionalInfo.gameType === "ROULETTE"
                      ? item.additionalInfo.color || "RED"
                      : item.gameType || "COINS"
                  ]
                : SkinColorToClass[item.items[0].colorKey || "GRAY"].background,
            )}
            style={{
              animationDelay: `${index * 50}ms`,
            }}
          >
            <div className="flex items-center justify-center">{children}</div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1">
                <Image
                  className={"h-[9px] min-w-[7px]"}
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
              <span className="flex items-center gap-1.5 text-xs font-bold text-light-1">
                <Coin className="inline size-3" />
                {item.kind === "COINS"
                  ? item.amount
                  : (item.items[0]?.price ?? 0)}
              </span>
            </div>
          </div>
        </TooltipTrigger>

        <TooltipContent className="flex items-center gap-1.5">
          <div className="flex items-center justify-center">
            {getGameIcon(item.gameType as GameType)}
          </div>
          <span className="font-semibold capitalize">
            {item.gameType === "ROULETTE"
              ? "Spin"
              : item.gameType.toLowerCase().replace("_", " ")}
          </span>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default WinsFeedItemCard;
