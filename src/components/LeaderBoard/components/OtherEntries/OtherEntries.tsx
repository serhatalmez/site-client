"use client";

import Image from "next/image";
import React from "react";

import { useLeaderboardContext } from "@/contexts/LeaderBoardContext";
import type {
  LeaderboardEntry,
  LeaderboardRaffleEntry,
} from "@/contexts/LeaderBoardContext/types";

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

  const displayName = isRaffleEntry(entry)
    ? entry.user.displayName
    : entry.displayName;
  const avatar = isRaffleEntry(entry) ? entry.user.avatar : entry.avatar;
  const wagered = isRaffleEntry(entry)
    ? entry.totalWageredDuring
    : entry.totalWager;

  return (
    <div className="flex h-12 w-full flex-row items-center gap-3 rounded-md border border-gray-17 bg-dark-secondary p-2 px-4 shadow-sm transition-transform duration-200 ease-out hover:scale-[1.02]">
      {/* Rank Number */}
      <div className="w-6 text-center text-sm text-white">{rank}</div>

      {/* User Info Section */}
      <div className="flex flex-row items-center gap-6">
        {/* Avatar */}
        <div className="relative size-8 overflow-hidden rounded-full border border-gray-21">
          <Image
            src={avatar}
            alt={`${displayName}'s avatar`}
            fill
            className="object-cover"
          />
        </div>

        {/* Username and Level */}
        <div className="flex flex-row items-center gap-2">
          <span className="text-sm text-white">{displayName}</span>
          <div className="flex items-center justify-center rounded border border-gray-b bg-gray-secondary px-2.5 py-1 text-xs text-white shadow-sm">
            {isRaffleEntry(entry)
              ? entry.user.currentLevel.Level
              : entry.currentLevel.Level}
          </div>
        </div>
      </div>

      {/* Wagered Section */}
      <div className="mb-2 flex h-6 w-32 items-center justify-center rounded-lg border border-gray-b bg-gray-secondary p-2.5 shadow-sm">
        <div className="flex items-center gap-1.5">
          <span className="text-xs leading-tight text-white/50">Wagered</span>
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
              {wagered.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const OtherEntriesNormal = () => {
  const { leaderboard } = useLeaderboardContext();

  const entries: LeaderboardEntry[] = (
    leaderboard && leaderboard.entries.length > 0
      ? [...leaderboard.entries].splice(3)
      : []
  ) as LeaderboardEntry[];

  const placeholders: LeaderboardEntry[] = new Array(17 - entries.length)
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

  return (
    <>
      {filledEntries.map((entry, index) => (
        <LeaderboardEntryComponent
          key={entry.userId}
          entry={entry}
          rank={index + 3 + 1}
          isRaffle={false}
          prize={leaderboard?.prize ?? 20000}
        />
      ))}
    </>
  );
};

const OtherEntriesRaffle = () => {
  const { leaderboard } = useLeaderboardContext();

  const entries: LeaderboardRaffleEntry[] = (
    leaderboard && leaderboard.entries.length > 0
      ? [...leaderboard.entries].splice(3)
      : []
  ) as LeaderboardRaffleEntry[];

  const placeholders: LeaderboardRaffleEntry[] = new Array(17 - entries.length)
    .fill(null)
    .map(() => ({
      tickets: 0,
      totalWageredDuring: 0,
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
      userId: Math.random().toString(),
    }));

  const filledEntries = [...entries, ...placeholders];

  return (
    <>
      {filledEntries.map((entry, index) => (
        <LeaderboardEntryComponent
          key={entry.userId}
          entry={entry}
          rank={index + 3 + 1}
          isRaffle
          prize={leaderboard?.prize ?? 20000}
        />
      ))}
    </>
  );
};

const OtherEntries = () => {
  const { isRaffle } = useLeaderboardContext();
  return isRaffle ? <OtherEntriesRaffle /> : <OtherEntriesNormal />;
};

export { OtherEntries };
