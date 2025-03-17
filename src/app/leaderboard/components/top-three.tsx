import Image from "next/image";
import React from "react";

import DisplayUser from "@/components/display-user";
import type {
  LeaderboardEntry,
  LeaderboardRaffleEntry,
} from "@/contexts/LeaderBoardContext/types";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { getPrizeForPosition } from "@/utils/get-prize-for-position";
const LoadingWrapper = ({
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
      <div className="absolute inset-0 bg-dark-secondary/5 backdrop-blur-[1px]" />
      <div className="absolute inset-0 animate-pulse bg-gray-700/10" />
    </div>
  );
};
const TopThreeNormal = () => {
  const { leaderboard, loading } = useLeaderboardStore();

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
      displayName: "User",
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
        0: "translate-y-[-140px]", // First place (taller)
        1: "translate-y-[-90px]", // Second place
        2: "translate-y-[-70px]", // Third place
      }[orderIndex] || "";

    // Calculate width adjustments based on podium sizes
    const podiumWidths = {
      0: 256, // First place width
      1: 208, // Second place width
      2: 192, // Third place width
    };

    // Calculate the width class
    const width = `w-[${podiumWidths[orderIndex as keyof typeof podiumWidths]}px]`;

    return `${baseStyles} ${width}`;
  };

  return (
    <div className="relative">
      <div className="flex justify-center gap-16">
        {displayOrder.map((orderIndex) => {
          const entry = filledEntries[orderIndex];
          const position = orderIndex + 1;
          const isFirstPlace = orderIndex === 0;

          return (
            <div key={entry.userId} className="relative">
              {/* Stats Section */}
              <LoadingWrapper loading={loading}>
                <div
                  className={`absolute inset-x-0 ${getPositionStyles(orderIndex)}`}
                >
                  <div className="flex flex-col items-center">
                    <div className="relative">
                      {isFirstPlace && (
                        <div className="absolute -top-6 left-1/2 size-12 -translate-x-1/2">
                          <Image
                            src="https://cdn.csgold.bet/assets/img/leaderboard/crown.png"
                            alt="Crown"
                            width={128}
                            height={128}
                          />
                        </div>
                      )}
                      <div className="mb-2">
                        <DisplayUser
                          user={entry}
                          noLevel
                          avatarSize={50}
                          type="vertical"
                          onClick={() => {
                            if (!entry.isAnon) {
                              userProfileModal.openModal({
                                userId: entry.userId,
                              });
                            }
                          }}
                        />
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="mb- flex h-6 min-w-[128px] items-center justify-center rounded-lg border border-gray-b bg-gray-secondary p-2.5 shadow-top-three">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs leading-tight text-white/50">
                            Points
                          </span>
                          <div className="h-2 w-0 border-l border-dashed border-gray-600 opacity-20" />
                          <div className="flex items-center gap-2">
                            <span className="truncate text-xs font-bold uppercase leading-tight text-gold-main">
                              {entry.totalWager >= 1_000_000
                                ? (entry.totalWager / 1_000_000).toFixed(1) +
                                  "M"
                                : entry.totalWager >= 1_000
                                  ? (entry.totalWager / 1_000).toFixed(1) + "K"
                                  : entry.totalWager}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="h-6" />
                      <div className="font-bold text-gold-main drop-shadow-[0_0_8px_rgba(245,190,57,0.4)]">
                        {`${getPrizeForPosition(leaderboard?.prize ?? 3000, orderIndex)} Coins`}
                      </div>
                    </div>
                  </div>
                </div>
              </LoadingWrapper>

              {/* Podium Image */}
              <LoadingWrapper loading={loading}>
                <div className="flex h-[250px] items-end">
                  <Image
                    src={`https://cdn.csgold.bet/assets/v2/lb/${position}.webp`}
                    alt={`Position ${position} background`}
                    width={
                      orderIndex === 0 ? 256 : orderIndex === 1 ? 208 : 192
                    }
                    height={
                      orderIndex === 0 ? 240 : orderIndex === 1 ? 192 : 160
                    }
                    className="object-contain"
                    priority
                  />
                  <div className="absolute bottom-0 left-0 h-[160px] w-full bg-gradient-to-b from-transparent via-[rgba(10,10,10,0.2)] to-[#13141b]" />
                </div>
              </LoadingWrapper>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const TopThreeRaffle = () => {
  const { leaderboard, loading } = useLeaderboardStore();

  const entries: LeaderboardRaffleEntry[] = (
    leaderboard && leaderboard.entries.length > 0
      ? [...leaderboard.entries].splice(0, 3)
      : []
  ) as LeaderboardRaffleEntry[];

  const placeholders: LeaderboardRaffleEntry[] = new Array(
    3 - entries.length || 1,
  )
    .fill(null)
    .map(() => ({
      user: {
        avatar: "/assets/img/avatars/anonymous.jpg",
        currentLevel: {
          Level: 0,
          Tier: "Gladiator",
          XP: 0,
        },
        displayName: "User",
        isAnon: false,
        xp: 0,
      },
      tickets: 1,
      totalWageredDuring: 1,
      userId: Math.random().toString(),
    }));

  const filledEntries = [...entries, ...placeholders];
  const displayOrder = [1, 0, 2];

  const getPositionStyles = (orderIndex: number) => {
    // Base styles for vertical positioning
    const baseStyles =
      {
        0: "translate-y-[-128px]", // First place (taller)
        1: "translate-y-[-64px]", // Second place
        2: "translate-y-[-80px]", // Third place
      }[orderIndex] || "";

    // Calculate width adjustments based on podium sizes
    const podiumWidths = {
      0: 256, // First place width
      1: 192, // Second place width
      2: 208, // Third place width
    };

    // Calculate the width class
    const width = `w-[${podiumWidths[orderIndex as keyof typeof podiumWidths]}px]`;

    return `${baseStyles} ${width}`;
  };

  return (
    <div className="relative">
      <div className="flex justify-center gap-16">
        {displayOrder &&
          displayOrder.map((orderIndex) => {
            const entry = filledEntries[orderIndex];
            const position = orderIndex + 1;
            const isFirstPlace = orderIndex === 0;

            if (!entry) return null;

            return (
              <div key={entry.userId} className="relative">
                {/* Stats Section */}
                <div
                  className={`absolute inset-x-0 ${getPositionStyles(orderIndex)}`}
                >
                  <div className="flex flex-col items-center">
                    <div className="relative">
                      {isFirstPlace && (
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                          <Image
                            src="https://cdn.csgold.bet/assets/img/leaderboard/crown.png"
                            alt="Crown"
                            width={128}
                            height={128}
                          />
                        </div>
                      )}
                      <div className="mb-2">
                        <Image
                          src={entry.user.avatar}
                          alt={`${entry.user.displayName}'s avatar`}
                          className="rounded-full object-cover"
                          width={50}
                          height={50}
                        />
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="mb-2 truncate text-xs text-white">
                        {entry.user.displayName}
                      </div>
                      <div className="mb-2 flex h-6 w-32 items-center justify-center rounded-lg border border-gray-b bg-gray-secondary p-2.5 shadow-sm">
                        <div className="flex items-center gap-1.5">
                          <span className="flex items-center gap-1 text-xs leading-tight text-white/50">
                            Snowballs
                          </span>
                          <div className="h-2 w-0 border-l border-dashed border-gray-600 opacity-20" />
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold uppercase leading-tight text-gold-main">
                              {entry.tickets >= 1_000_000
                                ? (entry.tickets / 1_000_000).toFixed(1) + "M"
                                : entry.tickets >= 1_000
                                  ? (entry.tickets / 1_000).toFixed(1) + "K"
                                  : entry.tickets}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="h-6" />
                      <div className="font-bold text-gold-main drop-shadow-[0_0_8px_rgba(245,190,57,0.4)]">
                        {`${getPrizeForPosition(leaderboard?.prize ?? 3000, orderIndex)} Coins`}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Podium Image */}
                <div className="flex h-[250px] items-end">
                  <Image
                    src={`https://cdn.csgold.bet/assets/v2/lb/${position}.webp`}
                    alt={`Position ${position} background`}
                    width={
                      orderIndex === 0 ? 256 : orderIndex === 1 ? 192 : 208
                    }
                    height={
                      orderIndex === 0 ? 240 : orderIndex === 1 ? 160 : 192
                    }
                    className="object-contain"
                    priority
                  />
                  <div className="absolute bottom-0 left-0 h-[160px] w-full bg-gradient-to-b from-transparent via-[rgba(10,10,10,0.2)] to-[#13141b]" />
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};
const TopThree = () => {
  const isRaffle = false;
  return (
    <div>
      {/* {isRaffle ? "true" : "false"}{" "} */}
      {isRaffle ? <TopThreeRaffle /> : <TopThreeNormal />}
    </div>
  );
};

export { TopThree };
