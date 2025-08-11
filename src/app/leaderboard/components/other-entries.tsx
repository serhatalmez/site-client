"use client";

import React from "react";

import DisplayUser from "@/components/display-user";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import type {
  LeaderboardEntry,
  LeaderboardRaffleEntry,
} from "@/features/leaderboard/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Coin from "@/icons/coin.svg";
import PointsIcon from "@/icons/points.svg";

const LeaderboardEntryComponent = ({
  entry,
  rank,
  isRaffle,
  prize,
}: {
  entry: LeaderboardEntry | LeaderboardRaffleEntry;
  rank: number;
  isRaffle: boolean;
  prize: number;
}) => {
  const isRaffleEntry = (
    entry: LeaderboardEntry | LeaderboardRaffleEntry,
  ): entry is LeaderboardRaffleEntry => {
    return "tickets" in entry;
  };

  const username = isRaffleEntry(entry) ? entry.user.username : entry.username;
  const avatar = isRaffleEntry(entry) ? entry.user.avatar : entry.avatar;
  const wagered = isRaffleEntry(entry)
    ? entry.totalWageredDuring
    : entry.totalWager;
  const totalWageredCoins = isRaffleEntry(entry)
    ? entry.totalWageredCoins
      ? entry.totalWageredCoins
      : 0
    : entry.totalWageredCoins
      ? entry.totalWageredCoins
      : 0;
  const { loading, prizeDistribution } = useLeaderboardStore();
  const userProfileModal = useModal(EModalType.OTHER_PROFILE);

  const formatedRank = () => {
    if (rank === 1) return `${rank}st`;
    if (rank === 2) return `${rank}nd`;
    if (rank === 3) return `${rank}rd`;
    return `${rank}th`;
  };

  const { isMobile } = useDeviceSize();

  return (
    <div className="z-10 flex w-full justify-between gap-3 rounded-md border border-white/5 bg-dark-1 p-6 transition-transform duration-200 ease-out hover:scale-[1.02] max-md:flex-col lg:[&_div]:self-center">
      <div className="flex max-w-36 shrink-0 items-center justify-start lg:max-w-full">
        <DisplayUser
          user={{
            avatar,
            username,
            currentLevel: isRaffleEntry(entry)
              ? entry.user.currentLevel
              : entry.currentLevel,
            ...(username !== "User"
              ? {
                  isAnon: isRaffleEntry(entry)
                    ? entry.user.isAnon
                    : entry.isAnon,
                }
              : {}),
          }}
          // levelSize="sm"
          avatarSize={24}
          usernameClassName="font-semibold text-light-1 text-base w-full !max-w-full"
          onClick={() => {
            if (isRaffleEntry(entry) && !entry.user.isAnon) {
              userProfileModal.openModal({ userId: entry.userId });
            } else if (!isRaffleEntry(entry) && !entry.isAnon) {
              userProfileModal.openModal({ userId: entry.userId });
            }
          }}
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
                      {wagered >= 1_000_000
                        ? (wagered / 1_000_000).toFixed(2) + "M"
                        : wagered >= 1_000
                          ? (wagered / 1_000).toFixed(2) + "K"
                          : wagered.toFixed(2)}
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
                      {wagered >= 1_000_000
                        ? (wagered / 1_000_000).toFixed(2) + "M"
                        : wagered >= 1_000
                          ? (wagered / 1_000).toFixed(2) + "K"
                          : wagered.toFixed(2)}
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
          {prize > 0 && (
            <div className="text-bold flex items-center justify-end gap-2 px-2 py-1 text-right text-sm font-semibold text-yellow-2">
              <>
                <Coin className="size-3.5" />
                <span>
                  {prize >= 1_000_000
                    ? (prize / 1_000_000).toFixed(2) + "M"
                    : prize >= 1_000
                      ? (prize / 1_000).toFixed(2) + "K"
                      : prize.toFixed(2)}
                </span>
              </>
            </div>
          )}
        </div>
        <div className="text-right text-sm font-semibold text-light-1">
          {formatedRank()}
        </div>
      </div>
    </div>
  );
};

// with 1-2-3, using on landing page
const LeaderboardEntriesNormal = ({ size = 20 }: { size?: number }) => {
  const { leaderboard, prizeDistribution } = useLeaderboardStore();

  if (
    !leaderboard ||
    !leaderboard.entries ||
    leaderboard.entries.length === 0
  ) {
    return null;
  }

  const entries: LeaderboardEntry[] = (
    leaderboard && leaderboard.entries.length > 0
      ? [...leaderboard.entries].splice(0)
      : []
  ) as LeaderboardEntry[];

  const placeholders: LeaderboardEntry[] = new Array(
    Math.max(size - entries?.length, 0),
  )
    .fill(null)
    .map(() => ({
      avatar: "/assets/img/avatars/anonymous.jpg",
      currentLevel: {
        Level: 0,
        Tier: "Gladiator",
        XP: 0,
      },
      username: "User",
      isAnon: true,
      totalWager: 0,
      totalWageredCoins: 0,
      userId: Math.random().toString(),
      xp: 0,
    }));

  const filledEntries = [...entries, ...placeholders].slice(0, size);

  return (
    <>
      {filledEntries.map((entry, index) => (
        <LeaderboardEntryComponent
          key={entry.userId}
          entry={entry}
          rank={index + 1}
          isRaffle={false}
          prize={prizeDistribution[index] ?? 0}
        />
      ))}
    </>
  );
};

const OtherEntriesNormal = () => {
  const { leaderboard, prizeDistribution } = useLeaderboardStore();
  const showingTopThree = false;
  const entries: LeaderboardEntry[] = (
    leaderboard && leaderboard.entries.length > 0
      ? [...leaderboard.entries].splice(showingTopThree ? 0 : 3)
      : []
  ) as LeaderboardEntry[];

  const placeholders: LeaderboardEntry[] = new Array(
    showingTopThree ? 20 : 17 - entries.length,
  )
    .fill(null)
    .map(() => ({
      avatar: "/assets/img/avatars/anonymous.jpg",
      currentLevel: {
        Level: 0,
        Tier: "Gladiator",
        XP: 0,
      },
      username: "User",
      isAnon: true,
      totalWager: 0,
      totalWageredCoins: 0,
      userId: Math.random().toString(),
      xp: 0,
    }));

  const filledEntries = [...entries, ...placeholders];

  const getPrize = (index: number) => {
    if (leaderboard && prizeDistribution && prizeDistribution.length > index) {
      return prizeDistribution[index];
    }

    return 0; // Default prize if not found
  };

  return (
    <>
      {filledEntries.map((entry, index) => (
        <LeaderboardEntryComponent
          key={entry.userId}
          entry={entry}
          rank={index + (showingTopThree ? 0 : 3) + 1}
          isRaffle={false}
          prize={getPrize(index + (showingTopThree ? 0 : 3))}
        />
      ))}
    </>
  );
};

const OtherEntriesRaffle = () => {
  const { leaderboard } = useLeaderboardStore();

  const entries = leaderboard?.entries as LeaderboardRaffleEntry[];

  if (!entries) return null;

  const placeholders: LeaderboardRaffleEntry[] = new Array(
    20 - entries?.length || 0,
  )
    .fill(null)
    .map(() => ({
      tickets: 1,
      totalWageredDuring: 1,
      totalWageredCoins: 1,
      user: {
        avatar: "/assets/img/avatars/anonymous.jpg",
        currentLevel: {
          Level: 0,
          Tier: "Gladiator",
          XP: 0,
        },
        username: "User",
        isAnon: false,
        xp: 0,
      },
      userId: Math.random().toString(),
    }));

  const filledEntries = [...entries, ...placeholders];

  return (
    <>
      {filledEntries.map((entry, index) => (
        <LeaderboardEntryComponent
          key={entry.userId}
          entry={entry}
          rank={index + 1}
          isRaffle
          prize={500 / (leaderboard?.entries.length ?? 20)}
        />
      ))}
    </>
  );
};

const OtherEntries = ({ isRaffle }: { isRaffle: boolean }) => {
  return isRaffle ? <OtherEntriesRaffle /> : <OtherEntriesNormal />;
};

export { LeaderboardEntriesNormal, OtherEntries };
