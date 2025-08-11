import DisplayUser from "@/components/display-user";
import type { IParticipant } from "@/features/leaderboard/types";
import Coin from "@/icons/coin.svg";
import PointsIcon from "@/icons/points.svg";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface ParticipantEntryProps {
  index: number;
  item: IParticipant;
  prize: number;
}
const ParticipantEntry = ({ index, item, prize }: ParticipantEntryProps) => {
  // convert totalAmount to a number if it's a string
  const totalAmount =
    typeof item.totalAmount === "string"
      ? parseFloat(item.totalAmount)
      : item.totalAmount;
  const formatedRank = () => {
    const rank = index + 1;
    if (rank === 1) return `${rank}st`;
    if (rank === 2) return `${rank}nd`;
    if (rank === 3) return `${rank}rd`;
    return `${rank}th`;
  };

  const totalWageredCoins = item.totalWageredCoins ? item.totalWageredCoins : 0;
  return (
    <div className="z-10 flex w-full justify-between gap-3 rounded-md border border-white/5 bg-dark-1 p-6 transition-transform duration-200 ease-out hover:scale-[1.02] max-md:flex-col lg:[&_div]:self-center">
      <div className="flex max-w-36 shrink-0 items-center justify-start lg:max-w-full">
        <DisplayUser
          user={{
            username: item.username,
            avatar: item.avatar,
            currentLevel: {
              Level: 5,
              Tier: "Gladiator",
            },
          }}
          avatarSize={24}
          usernameClassName="font-semibold text-light-1 text-base w-full !max-w-full"
          className="gap-3"
          nameRankClassName="gap-3"
        />
      </div>
      <div className="relative flex items-center gap-3">
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger>
              <div className="relative flex items-center justify-end rounded-lg">
                <div className="flex items-center gap-2">
                  <PointsIcon className="size-4 text-light-3" />
                  <div className="flex items-center justify-end gap-1">
                    <span className="text-sm font-medium uppercase leading-tight text-light-3">
                      {totalAmount >= 1_000_000
                        ? (totalAmount / 1_000_000).toFixed(2) + "M"
                        : totalAmount >= 1_000
                          ? (totalAmount / 1_000).toFixed(2) + "K"
                          : totalAmount.toFixed(2)}
                    </span>
                    <span className="text-sm font-medium text-light-3">
                      Points
                    </span>
                  </div>
                </div>
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <div className="flex flex-col gap-2 py-1">
                <div className="flex items-center gap-2">
                  <PointsIcon className="size-4 text-light-3" />
                  <div className="flex items-center justify-end gap-1">
                    <span className="text-sm font-medium uppercase leading-tight text-light-3">
                      {totalAmount >= 1_000_000
                        ? (totalAmount / 1_000_000).toFixed(2) + "M"
                        : totalAmount >= 1_000
                          ? (totalAmount / 1_000).toFixed(2) + "K"
                          : totalAmount.toFixed(2)}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Coin className="size-4" />
                  <div className="flex items-center justify-end gap-1">
                    <span className="text-sm font-medium uppercase leading-tight text-yellow-2">
                      {totalWageredCoins >= 1_000_000
                        ? (totalWageredCoins / 1_000_000).toFixed(2) + "M"
                        : totalWageredCoins >= 1_000
                          ? (totalWageredCoins / 1_000).toFixed(2) + "K"
                          : totalWageredCoins.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        <div className="flex w-full flex-wrap justify-end gap-6">
          {/* Prize Section */}
          <div className="text-bold flex items-center justify-end gap-2 px-2 py-1 text-right text-sm font-semibold text-yellow-2">
            <Coin className="size-3.5" />
            <span>
              {prize >= 1_000_000
                ? (prize / 1_000_000).toFixed(2) + "M"
                : prize >= 1_000
                  ? (prize / 1_000).toFixed(2) + "K"
                  : prize.toFixed(2)}
            </span>
          </div>
        </div>
        <div className="text-right text-sm font-semibold text-light-1">
          {formatedRank()}
        </div>
      </div>
    </div>
  );
};

export default ParticipantEntry;
