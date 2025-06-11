import Image from "next/image";
import React from "react";

import DisplayUser from "@/components/display-user";
import type { LeaderboardEntry } from "@/contexts/LeaderBoardContext/types";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Coin from "@/icons/coin.svg";
import PointsIcon from "@/icons/points.svg";
import { cn } from "@/lib/utils";
import { getPrizeForPosition } from "@/utils/get-prize-for-position";

const TopThreeWrapper = ({
  loading,
  children,
}: {
  loading: boolean;
  children: React.ReactNode;
}) => {
  if (!loading) return children;

  return (
    <div className="relative">
      {children}
      <div className="absolute inset-0 bg-dark-2/5 backdrop-blur-[1px]" />
      <div className="absolute inset-0 animate-pulse bg-gray-700/10" />
    </div>
  );
};
const TopThreeNormal = () => {
  const { leaderboard, loading } = useLeaderboardStore();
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
      userId: Math.random().toString(),
      xp: 0,
    }));

  const filledEntries = [...entries, ...placeholders];
  const displayOrder = [1, 0, 2];

  const getPositionStyles = (orderIndex: number) => {
    // Base styles for vertical positioning
    const baseStyles =
      {
        0: "translate-y-[25px] -translate-x-[2px] max-md:-top-16 max-md:-translate-x-[70px]", // First place (taller)
        1: "translate-y-[75px] -translate-x-[24px] max-md:top-10 max-md:translate-x-[4px]", // Second place
        2: "translate-y-[80px] -translate-x-[28px] max-md:top-12 max-md:-translate-x-[36px]", // Third place
      }[orderIndex] || "";

    // Calculate width adjustments based on podium sizes
    const podiumWidths = {
      0: 223, // First place width
      1: 156, // Second place width
      2: 156, // Third place width
    };

    // Calculate the width class
    const width = `lg:w-[${podiumWidths[orderIndex as keyof typeof podiumWidths]}px]`;

    return `${baseStyles} ${width}`;
  };

  const getPositionColor = (orderIndex: number) => {
    return (
      {
        0: "bg-[#795724] border border-white/20", // First place
        1: "bg-[#505050] border border-white/5", // Second place
        2: "bg-[#3B2620] border border-white/5", // Third place
      }[orderIndex] || "bg-[#795724] border border-white/5"
    );
  };

  return (
    <div className="relative mt-24 max-md:mt-24">
      <div className="flex justify-center gap-16">
        {displayOrder.map((orderIndex) => {
          const entry = filledEntries[orderIndex];
          const position = orderIndex + 1;

          return (
            <div key={entry.userId} className="relative">
              {/* Stats Section */}
              <TopThreeWrapper loading={loading}>
                <div
                  className={`absolute z-20 ${getPositionStyles(orderIndex)}`}
                >
                  <div className="flex flex-col items-center">
                    <div className="relative">
                      <div
                        className={cn(
                          "mb-3 max-md:px-2 max-md:py-2 px-5 py-4 gap-3 rounded-lg max-w-full lg:min-w-48 flex items-center justify-center",
                          getPositionColor(orderIndex),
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
                          usernameClassName="!max-w-full max-md:text-xs"
                          nameRankClassName="gap-3"
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-3 max-md:gap-2">
                      <div className="flex items-center gap-2 rounded-lg border border-white/5 bg-[#372B04] p-3 max-md:gap-1.5 max-md:p-1">
                        <Coin className="max-md:size-3" />
                        <div className="font-bold text-yellow-2 max-md:text-xs">
                          {getPrizeForPosition(
                            leaderboard?.prize ?? 3000,
                            orderIndex,
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 rounded-lg border border-white/5 bg-green-4 p-3 max-md:gap-1 max-md:p-1">
                        <PointsIcon className="size-4 text-green-1 max-md:size-3" />

                        <div className="flex items-center gap-1 max-md:text-xs">
                          <div className="font-bold text-green-1 max-md:text-xs">
                            {entry.totalWager >= 1_000_000
                              ? (entry.totalWager / 1_000_000).toFixed(1) + "M"
                              : entry.totalWager >= 1_000
                                ? (entry.totalWager / 1_000).toFixed(1) + "K"
                                : entry.totalWager}
                          </div>
                          <span className="text-green-1">Points</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TopThreeWrapper>

              {/* Podium Image */}
              <TopThreeWrapper loading={loading}>
                <div
                  className={cn(
                    "flex h-[256px] max-md:h-fit w-full items-end z-0",
                    orderIndex === 0 &&
                      "max-md:translate-y-[-150px] max-md:w-[145px] max-md:absolute max-md:left-1/2 max-md:-translate-x-1/2",
                    orderIndex === 1 &&
                      "translate-y-[56px] max-md:translate-y-[20px] max-md:translate-x-[16px] max-md:scale-[0.80]",
                    orderIndex === 2 &&
                      "translate-y-[70px] max-md:translate-y-[25px] max-md:-translate-x-[16px] max-md:scale-[0.70]",
                  )}
                >
                  <Image
                    src={`https://cdn.csgold.bet/assets/v2/lb/card_${position}.png`}
                    alt={`Position ${position} background`}
                    width={orderIndex === 0 ? 223 : 156}
                    height={orderIndex === 0 ? 411 : 200}
                    className={cn("object-contain")}
                    draggable={false}
                    priority
                  />
                </div>
              </TopThreeWrapper>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export { TopThreeNormal };
