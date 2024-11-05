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

  const getEntryStyles = (position: number) => {
    // Base classes without width/height
    const baseClasses =
      "relative flex flex-col items-center p-4 rounded-lg bg-no-repeat bg-cover";

    switch (position) {
      case 0: // 1st place - 252x294
        return `${baseClasses} w-[252px] h-[294px] z-20`;
      case 1: // 2nd place - 185x184
        return `${baseClasses} w-[185px] h-[184px] z-10 mt-[110px]`;
      case 2: // 3rd place - 200x233
        return `${baseClasses} w-[200px] h-[233px] z-10 mt-[61px]`;
      default:
        return baseClasses;
    }
  };

  return (
    <div className="flex items-start justify-center gap-[61px]">
      {displayOrder.map((orderIndex) => {
        const entry = filledEntries[orderIndex];
        const position = orderIndex + 1;

        return (
          <div
            key={entry.userId}
            className={getEntryStyles(orderIndex)}
            style={{
              backgroundImage: `url("/assets/img/leaderboard/${position}.png")`,
            }}
          >
            <div className="mb-4">
              <Image
                src={entry.avatar}
                alt={`${entry.displayName}'s avatar`}
                className="rounded-full object-cover"
                width={50}
                height={50}
              />
            </div>
            <div className="text-center">
              <div className="mb-2 text-[12px] text-white">
                {entry.displayName}
              </div>
              <div className="flex h-[22px] w-[129.25px] flex-col items-center justify-center rounded-[9px] border border-gray-b bg-gray-secondary p-[10px] shadow-[0px_1px_4px_rgba(0,0,0,0.15)]">
                <div className="flex h-[14px] w-[109.25px] items-center gap-[6px]">
                  <span className="h-[14px] w-[49px] text-[12px] leading-[14px] text-white/50">
                    Wagered
                  </span>

                  {/* Dashed separator */}
                  <div className="h-[8.77px] w-0 border-l border-dashed border-[#595959] opacity-[0.19]" />

                  <div className="flex h-[14px] w-[48.25px] items-center gap-[7px]">
                    <div className="relative size-[11.25px] shrink-0">
                      <Image
                        src="https://cdn.csgold.bet/assets/img/app/chips.svg?w=32&q=75"
                        alt="Coin"
                        className="absolute left-0 top-[1.38px]"
                        width={11.25}
                        height={11.25}
                      />
                    </div>

                    <div className="flex h-[14px] w-[30px] items-center justify-center">
                      <span className="text-[12px] uppercase leading-[14px] text-[#F5BE39]">
                        {entry.totalWager?.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 text-yellow-400">
              {`${getPrizeForPosition(leaderboard?.prize ?? 20000, orderIndex)} COINS`}
            </div>
          </div>
        );
      })}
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
      case 0: // 1st place - 252x294
        return `${baseClasses} w-[252px] h-[294px] z-20`;
      case 1: // 2nd place - 185x184
        return `${baseClasses} w-[185px] h-[184px] z-10 mt-[110px]`;
      case 2: // 3rd place - 200x233
        return `${baseClasses} w-[200px] h-[233px] z-10 mt-[61px]`;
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
