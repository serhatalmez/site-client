import { useRouter } from "next/navigation";

import { getGameIcon } from "@/app/profile/components/bets";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Games } from "@/features/app/constants/games";
import { SkinColorToClass } from "@/features/landing/constants";
import type { FeedItem } from "@/features/landing/types";
import type { GameType } from "@/features/site/types";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
import { CoinDisplayer } from "@/components/coin-displayer";

interface WinsFeedItemCardProps {
  item: FeedItem;
  children: React.ReactNode;
}

const WinsFeedItemCard = ({ item, children }: WinsFeedItemCardProps) => {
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
              "flex gap-3 h-[70px] w-[150px] items-center bg-dark-1 rounded-xl p-4 duration-300 ease-in-out",
            )}
          >
            <div className="flex items-center justify-center">{children}</div>
            <div className="flex flex-col gap-1 min-w-0 text-left">
              <span className="text-xs font-semibold text-light-4 truncate">
                {item.user.username}
              </span>

              <CoinDisplayer
                amount={
                  item.kind === "COINS"
                    ? item.amount
                    : (item.items[0]?.price ?? 0)
                }
                size={"sm"}
              />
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
