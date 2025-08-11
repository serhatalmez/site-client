import { Trans } from "@lingui/react";
import { Trans as TransMacro } from "@lingui/react/macro";
import Image from "next/image";

import DisplayUser from "@/components/display-user";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import type { LeaderboardEntry } from "@/features/leaderboard/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Coin from "@/icons/coin.svg";
import PointsIcon from "@/icons/points.svg";
import { cn } from "@/lib/utils";

const TopThreeNormal = () => {
  const { leaderboard, loading, prizeDistribution } = useLeaderboardStore();
  const { isMobile } = useDeviceSize();
  const entries: LeaderboardEntry[] = (
    leaderboard && leaderboard.entries.length > 0
      ? [...leaderboard.entries].splice(0, 3)
      : []
  ) as LeaderboardEntry[];

  const userProfileModal = useModal(EModalType.OTHER_PROFILE);

  const placeholders: LeaderboardEntry[] = new Array(3 - entries.length)
    .fill(null)
    .map(() => ({
      avatar: "/assets/img/avatars/anonymous.jpg",
      currentLevel: {
        Level: 0,
        Tier: "Gladiator",
        XP: 0,
      },
      username: "User",
      isAnon: false,
      totalWager: 0,
      totalWageredCoins: 0,
      userId: Math.random().toString(),
      xp: 0,
    }));

  const filledEntries = [...entries, ...placeholders];
  const displayOrder = [1, 0, 2];

  const returnImageWidthAndHeight = (orderIndex: number) => {
    if (isMobile) {
      switch (orderIndex) {
        case 0:
          return { width: 149, height: 308 };
        case 1:
          return { width: 76, height: 252 };
        case 2:
          return { width: 76, height: 252 };
        default:
          return { width: 76, height: 252 };
      }
    }

    switch (orderIndex) {
      case 0:
        return { width: 260, height: 411 };
      case 1:
        return { width: 170, height: 300 };
      case 2:
        return { width: 170, height: 300 };
      default:
        return { width: 156, height: 300 };
    }
  };

  const returnContainerStyle = (orderIndex: number) => {
    switch (orderIndex) {
      case 0:
        return "bg-[#795724] lg:h-16 border border-white/20 rounded-lg p-4 py-4";
      case 1:
        return "bg-[#505050] lg:h-14 border border-white/5 rounded-lg p-4";
      case 2:
        return "bg-[#3B2620] lg:h-14 border border-white/5 rounded-lg p-4";
      default:
        return "bg-[#3B2620] lg:h-14 border border-white/5 rounded-lg p-4";
    }
  };

  const getPrize = (index: number) => {
    if (
      leaderboard &&
      leaderboard.prizeDistribution &&
      leaderboard.prizeDistribution.length > index
    ) {
      return leaderboard.prizeDistribution[index];
    }

    return 0; // Default prize if not found
  };

  return (
    <div className="absolute flex w-full justify-center gap-12">
      {displayOrder.map((orderIndex) => {
        const entry = filledEntries[orderIndex];
        const position = orderIndex + 1;
        const totalWageredCoins = entry.totalWageredCoins
          ? entry.totalWageredCoins
          : 0;
        return (
          <div
            key={entry.userId}
            className={cn(
              "relative flex flex-col lg:px-12 items-center justify-center",
              orderIndex === 0 && "-mt-8",
              orderIndex === 1 && "lg:mt-12",
              orderIndex === 2 && "lg:mt-24",
            )}
          >
            <Image
              src={`https://cdn.csgold.bet/assets/v2/lb/card_${position}.png`}
              alt={`Leaderboard Card ${position}`}
              width={returnImageWidthAndHeight(orderIndex).width}
              height={returnImageWidthAndHeight(orderIndex).height}
              className="object-cover"
            />
            <div className="absolute flex w-full flex-col items-center gap-3">
              <div
                className={cn(
                  "flex items-center",
                  returnContainerStyle(orderIndex),
                )}
              >
                <DisplayUser
                  user={entry}
                  avatarSize={isMobile ? 18 : 32}
                  onClick={() => {
                    if (!entry.isAnon) {
                      userProfileModal.openModal({
                        userId: entry.userId,
                      });
                    }
                  }}
                  className="gap-3"
                  usernameClassName="!max-w-[70px]"
                  nameRankClassName="gap-3"
                />
              </div>
              <div className="flex h-11 items-center gap-3 max-md:h-6">
                <div className="flex h-full w-fit items-center gap-2 rounded-lg border border-white/5 bg-[#372B04] p-3 max-md:px-2">
                  <Coin />
                  <div className="font-bold text-yellow-2 max-md:text-xs">
                    {getPrize(orderIndex)}
                  </div>
                </div>
                <TooltipProvider delayDuration={0}>
                  <Tooltip>
                    <TooltipTrigger>
                      <div className="flex h-full w-fit items-center gap-2 rounded-lg border border-white/5 bg-green-4 p-3 max-md:px-2">
                        <PointsIcon className="text-green-1" />
                        <div className="flex items-center gap-1 max-md:text-xs">
                          <div className="font-semibold text-green-1 max-md:text-xs">
                            {entry.totalWager >= 1_000_000
                              ? (entry.totalWager / 1_000_000).toFixed(1) + "M"
                              : entry.totalWager >= 1_000
                                ? (entry.totalWager / 1_000).toFixed(1) + "K"
                                : entry.totalWager}
                          </div>
                          <span className="font-semibold text-green-1">
                            <Trans id="top.three_points" />
                          </span>
                        </div>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <div className="flex flex-col gap-2 py-1">
                        <div className="flex items-center gap-2">
                          <PointsIcon className="size-4 text-light-3" />
                          <div className="flex items-center justify-end gap-1">
                            <span className="text-sm font-medium uppercase leading-tight text-light-3">
                              {entry.totalWager >= 1_000_000
                                ? (entry.totalWager / 1_000_000).toFixed(1) +
                                  "M"
                                : entry.totalWager >= 1_000
                                  ? (entry.totalWager / 1_000).toFixed(1) + "K"
                                  : entry.totalWager}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Coin className="size-4" />
                          <div className="flex items-center justify-end gap-1">
                            <span className="text-sm font-medium uppercase leading-tight text-yellow-2">
                              {totalWageredCoins >= 1_000_000
                                ? (totalWageredCoins / 1_000_000).toFixed(1) +
                                  "M"
                                : totalWageredCoins >= 1_000
                                  ? (totalWageredCoins / 1_000).toFixed(1) + "K"
                                  : totalWageredCoins}
                            </span>
                          </div>
                        </div>
                      </div>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const TopThreeMobile = () => {
  const { leaderboard, loading, prizeDistribution } = useLeaderboardStore();
  const { isMobile } = useDeviceSize();
  const entries: LeaderboardEntry[] = (
    leaderboard && leaderboard.entries.length > 0
      ? [...leaderboard.entries].splice(0, 3)
      : []
  ) as LeaderboardEntry[];

  const userProfileModal = useModal(EModalType.OTHER_PROFILE);

  const placeholders: LeaderboardEntry[] = new Array(3 - entries.length)
    .fill(null)
    .map(() => ({
      avatar: "/assets/img/avatars/anonymous.jpg",
      currentLevel: {
        Level: 0,
        Tier: "Gladiator",
        XP: 0,
      },
      username: "User",
      isAnon: false,
      totalWager: 0,
      totalWageredCoins: 0,
      userId: Math.random().toString(),
      xp: 0,
    }));

  const filledEntries = [...entries, ...placeholders];
  const displayOrder = [1, 0, 2];

  const returnImageWidthAndHeight = (orderIndex: number) => {
    switch (orderIndex) {
      case 0:
        return { width: 149, height: 308 };
      case 1:
        return { width: 90, height: 252 };
      case 2:
        return { width: 90, height: 252 };
      default:
        return { width: 90, height: 252 };
    }
  };

  const returnContainerStyle = (orderIndex: number) => {
    switch (orderIndex) {
      case 0:
        return "bg-[#795724] lg:h-16 border-white/20";
      case 1:
        return "bg-[#505050] lg:h-14";
      case 2:
        return "bg-[#3B2620] lg:h-14";
      default:
        return "bg-[#3B2620] lg:h-14";
    }
  };

  return (
    <div className="absolute flex w-full justify-center gap-0">
      <div className="absolute -z-10 -mt-6 px-6">
        <Image
          src={`https://cdn.csgold.bet/assets/v2/lb/card_1.png`}
          alt={`Leaderboard Card 1`}
          width={returnImageWidthAndHeight(0).width}
          height={returnImageWidthAndHeight(0).height}
          className="object-cover"
        />
        <div className="absolute left-0 top-28 flex w-full flex-col items-center gap-2">
          <div
            className={cn(
              "flex items-center border border-white/5 rounded-lg p-2",
              returnContainerStyle(0),
            )}
          >
            <DisplayUser
              user={filledEntries[0]}
              avatarSize={isMobile ? 20 : 32}
              onClick={() => {
                if (!filledEntries[0].isAnon) {
                  userProfileModal.openModal({
                    userId: filledEntries[0].userId,
                  });
                }
              }}
              className="gap-3"
              usernameClassName="!max-w-[70px] text-sm"
              nameRankClassName="gap-3"
            />
          </div>
          <div className="flex h-11 items-center gap-3 max-md:h-6">
            <div className="flex h-full w-fit items-center gap-2 rounded-lg border border-white/5 bg-[#372B04] p-3 max-md:px-2">
              <Coin />
              <div className="font-bold text-yellow-2 max-md:text-xs">
                {prizeDistribution[0] ?? 0}
              </div>
            </div>
            <div className="flex h-full w-fit items-center gap-2 rounded-lg border border-white/5 bg-green-4 p-3 max-md:px-2">
              <PointsIcon className="text-green-1" />
              <div className="flex items-center gap-1 max-md:text-xs">
                <div className="font-semibold text-green-1 max-md:text-xs">
                  {filledEntries[0].totalWager >= 1_000_000
                    ? (filledEntries[0].totalWager / 1_000_000).toFixed(1) + "M"
                    : filledEntries[0].totalWager >= 1_000
                      ? (filledEntries[0].totalWager / 1_000).toFixed(1) + "K"
                      : filledEntries[0].totalWager}
                </div>
                <span className="font-semibold text-green-1">
                  {" "}
                  <TransMacro id="top.three_points">Points</TransMacro>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute left-4 top-44 px-6">
        <Image
          src={`https://cdn.csgold.bet/assets/v2/lb/card_2.png`}
          alt={`Leaderboard Card 2`}
          width={returnImageWidthAndHeight(1).width}
          height={returnImageWidthAndHeight(1).height}
          className="object-cover"
        />
        <div className="absolute left-0 top-[70px] flex w-full flex-col items-center gap-3">
          <div
            className={cn(
              "flex items-center border border-white/5 rounded-lg p-2",
              returnContainerStyle(1),
            )}
          >
            <DisplayUser
              user={filledEntries[1]}
              avatarSize={isMobile ? 20 : 32}
              onClick={() => {
                if (!filledEntries[1].isAnon) {
                  userProfileModal.openModal({
                    userId: filledEntries[1].userId,
                  });
                }
              }}
              className="gap-3"
              usernameClassName="!max-w-[40px] text-sm"
              nameRankClassName="gap-3"
            />
          </div>
          <div className="flex h-11 items-center gap-1 max-md:h-6">
            <div className="flex h-full w-fit items-center gap-2 rounded-lg border border-white/5 bg-[#372B04] p-3 max-md:px-2">
              <Coin />
              <div className="font-bold text-yellow-2 max-md:text-xs">
                {prizeDistribution[1] ?? 0}
              </div>
            </div>
            <div className="flex h-full w-fit items-center gap-2 rounded-lg border border-white/5 bg-green-4 p-3 max-md:px-2">
              <PointsIcon className="text-green-1" />
              <div className="flex items-center gap-1 max-md:text-xs">
                <div className="font-semibold text-green-1 max-md:text-xs">
                  {filledEntries[1].totalWager >= 1_000_000
                    ? (filledEntries[1].totalWager / 1_000_000).toFixed(1) + "M"
                    : filledEntries[1].totalWager >= 1_000
                      ? (filledEntries[1].totalWager / 1_000).toFixed(1) + "K"
                      : filledEntries[1].totalWager}
                </div>
                <span className="font-semibold text-green-1">
                  {" "}
                  <Trans id="top.three_points" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute right-4 top-52 px-6">
        <Image
          src={`https://cdn.csgold.bet/assets/v2/lb/card_3.png`}
          alt={`Leaderboard Card 3`}
          width={returnImageWidthAndHeight(2).width}
          height={returnImageWidthAndHeight(2).height}
          className="object-cover"
        />
        <div className="absolute left-0 top-[70px] flex w-full flex-col items-center gap-3">
          <div
            className={cn(
              "flex items-center border border-white/5 rounded-lg p-2",
              returnContainerStyle(2),
            )}
          >
            <DisplayUser
              user={filledEntries[2]}
              avatarSize={isMobile ? 20 : 32}
              onClick={() => {
                if (!filledEntries[2].isAnon) {
                  userProfileModal.openModal({
                    userId: filledEntries[2].userId,
                  });
                }
              }}
              className="gap-3"
              usernameClassName="!max-w-[40px] text-sm"
              nameRankClassName="gap-3"
            />
          </div>
          <div className="flex h-11 items-center gap-1 max-md:h-6">
            <div className="flex h-full w-fit items-center gap-2 rounded-lg border border-white/5 bg-[#372B04] p-3 max-md:px-2">
              <Coin />
              <div className="font-bold text-yellow-2 max-md:text-xs">
                {prizeDistribution[2] ?? 0}
              </div>
            </div>
            <div className="flex h-full w-fit items-center gap-2 rounded-lg border border-white/5 bg-green-4 p-3 max-md:px-2">
              <PointsIcon className="text-green-1" />
              <div className="flex items-center gap-1 max-md:text-xs">
                <div className="font-semibold text-green-1 max-md:text-xs">
                  {filledEntries[2].totalWager >= 1_000_000
                    ? (filledEntries[2].totalWager / 1_000_000).toFixed(1) + "M"
                    : filledEntries[2].totalWager >= 1_000
                      ? (filledEntries[2].totalWager / 1_000).toFixed(1) + "K"
                      : filledEntries[2].totalWager}
                </div>
                <span className="font-semibold text-green-1">
                  {" "}
                  <Trans id="top.three_points" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TopThreeWrapper = () => {
  const { isMobile } = useDeviceSize();

  return isMobile ? <TopThreeMobile /> : <TopThreeNormal />;
};

export { TopThreeWrapper };
