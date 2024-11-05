import Image from "next/image";
import React from "react";

import { useLeaderboardContext } from "@/contexts/LeaderBoardContext";
import type {
  LeaderboardEntry,
  LeaderboardRaffleEntry,
} from "@/contexts/LeaderBoardContext/types";
import { getPrizeForPosition } from "@/utils/getPrizeForPosition";

const TopThreeNormal = () => {
  const { leaderboard } = useLeaderboardContext();

  const entries: LeaderboardEntry[] = (
    leaderboard && leaderboard.entries.length > 0
      ? [...leaderboard.entries].splice(0, 3)
      : []
  ) as LeaderboardEntry[];

  const placeholders: LeaderboardEntry[] = new Array(3 - entries.length)
    .fill(null)
    .map(() => ({
      avatar: "https://cdn.csgold.bet/assets/img/avatars/anonymous.jpg",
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

  const getStatsPositionStyles = (orderIndex: number) => {
    switch (orderIndex) {
      case 0:
        return "-mt-20";
      case 1:
        return "-mt-4";
      case 2:
        return "-mt-8";
      default:
        return "";
    }
  };
  return (
    <div className="relative">
      <div className="absolute inset-x-0 top-0 z-10">
        <div className="flex justify-center gap-40">
          {displayOrder.map((orderIndex) => {
            const entry = filledEntries[orderIndex];
            return (
              <div
                key={`stats-${entry.userId}`}
                className={`flex flex-col items-center ${getStatsPositionStyles(orderIndex)}`}
              >
                <div className="mb-2">
                  <Image
                    src={entry.avatar}
                    alt={`${entry.displayName}'s avatar`}
                    className="rounded-full object-cover"
                    width={50}
                    height={50}
                  />
                </div>
                <div className="text-center">
                  <div className="mb-2 text-xs text-white">
                    {entry.displayName}
                  </div>
                  <div className="mb-2 flex h-6 w-32 items-center justify-center rounded-lg border border-gray-b bg-gray-secondary p-2.5 shadow-sm">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs leading-tight text-white/50">
                        Wagered
                      </span>
                      <div className="h-2 w-0 border-l border-dashed border-gray-600 opacity-20" />
                      <div className="flex items-center gap-2">
                        <div className="relative size-3">
                          <Image
                            src="https://cdn.csgold.bet/assets/img/app/chips.svg?w=32&q=75"
                            alt="Coin"
                            className="absolute left-0 top-0.5"
                            width={12}
                            height={12}
                          />
                        </div>
                        <span className="text-xs font-bold uppercase leading-tight text-[#F5BE39]">
                          {entry.totalWager?.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="h-6" />
                  <div className="font-bold text-[#F5BE39] drop-shadow-[0_0_8px_rgba(245,190,57,0.)]">
                    {`${getPrizeForPosition(leaderboard?.prize ?? 20000, orderIndex)} Coins`}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex justify-center gap-16">
        {displayOrder.map((orderIndex) => {
          const entry = filledEntries[orderIndex];
          const position = orderIndex + 1;

          return (
            <div
              key={`image-${entry.userId}`}
              className="flex h-[294px] items-end"
            >
              <Image
                src={`https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/leaderboard/${position}.webp`}
                alt={`Position ${position} background`}
                width={orderIndex === 0 ? 256 : orderIndex === 1 ? 192 : 208}
                height={orderIndex === 0 ? 288 : orderIndex === 1 ? 192 : 224}
                className="object-contain"
                priority
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

const TopThreeRaffle = () => {
  const { leaderboard } = useLeaderboardContext();

  const entries: LeaderboardRaffleEntry[] = (
    leaderboard && leaderboard.entries.length > 0
      ? [...leaderboard.entries].splice(0, 3)
      : []
  ) as LeaderboardRaffleEntry[];

  const placeholders: LeaderboardRaffleEntry[] = new Array(3 - entries.length)
    .fill(null)
    .map(() => ({
      user: {
        avatar: "https://cdn.csgold.bet/assets/img/avatars/anonymous.jpg",
        currentLevel: {
          Level: 0,
          Tier: "Gladiator",
          XP: 0,
        },
        displayName: "User",
        isAnon: false,
        xp: 0,
      },
      tickets: 0,
      totalWageredDuring: 0,
      userId: Math.random().toString(),
    }));

  const filledEntries = [...entries, ...placeholders];
  const displayOrder = [1, 0, 2];

  const getRaffleStyles = (position: number) => {
    const baseClasses =
      "relative flex flex-col items-center p-4 rounded-lg bg-no-repeat bg-cover";

    switch (position) {
      case 0:
        return `${baseClasses} w-64 h-72 z-20`;
      case 1:
        return `${baseClasses} w-46 h-46 z-10 mt-28`;
      case 2:
        return `${baseClasses} w-50 h-58 z-10 mt-15`;
      default:
        return baseClasses;
    }
  };

  return (
    <div className="flex items-start justify-center gap-4">
      {displayOrder.map((orderIndex) => {
        const entry = filledEntries[orderIndex];
        const position = orderIndex + 1;

        return (
          <div
            key={entry.userId}
            className={getRaffleStyles(orderIndex)}
            style={{
              backgroundImage: `url("/assets/img/raffle/${position}.svg")`,
            }}
          >
            <div className="text-center">
              <div className="mb-2 text-lg font-bold text-white">
                {entry.user.displayName}
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-gray-200">
                <span>TICKETS</span>
                <span>{entry.tickets?.toString() ?? "0"}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const TopThree = () => {
  const { isRaffle } = useLeaderboardContext();
  return isRaffle ? <TopThreeRaffle /> : <TopThreeNormal />;
};

export { TopThree };
