"use client";

import { motion } from "framer-motion";
import React from "react";
import { useShallow } from "zustand/react/shallow";

import DisplayUser from "@/components/display-user";
import { Icons } from "@/constants/icons";
import { useLeaderboardContext } from "@/contexts/LeaderBoardContext";
import type {
  LeaderboardEntry,
  LeaderboardRaffleEntry,
} from "@/contexts/LeaderBoardContext/types";
import { useAppStore } from "@/features/app/store";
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
  const { loading } = useLeaderboardContext();

  return (
    <LoadingWrapper loading={loading}>
      <div className="flex h-12 w-full flex-row items-center gap-3 rounded-md border border-gray-secondary bg-dark-secondary p-2 px-4 shadow-sm transition-transform duration-200 ease-out hover:scale-[1.02]">
        {/* Left section with fixed elements */}
        <div className="flex shrink-0 items-center gap-6">
          {/* Rank Number */}
          <div className="w-6 text-center text-sm text-white">{rank}</div>

          {/* Avatar */}
          {/* <div className="relative overflow-hidden border rounded-full size-8 border-gray-21">
            <Image
              src={avatar}
              alt={`${displayName}'s avatar`}
              fill
              className="object-cover"
            />
          </div> */}
          <DisplayUser
            user={{
              avatar,
              displayName,
              // currentLevel: entry.currentLevel,
              currentLevel: isRaffleEntry(entry)
                ? entry.user.currentLevel
                : entry.currentLevel,
            }}
            levelSize="sm"
            avatarSize={32}
          />
        </div>

        {/* Middle section with name and level */}
        <div className="flex min-w-0 items-center gap-2">
          {/* Username with truncate */}
          {/* <span className="text-sm text-white truncate" title={displayName}>
            {displayName}
          </span> */}
          {/* Level Badge */}
          {/* <div className="flex shrink-0 items-center justify-center rounded border border-gray-b bg-gray-secondary px-2.5 py-1 text-xs text-white shadow-sm">
            {isRaffleEntry(entry)
              ? entry.user.currentLevel.Level
              : entry.currentLevel.Level}
          </div> */}
        </div>

        {/* Right section with fixed content */}
        <div className="ml-auto flex shrink-0 items-center gap-3">
          {/* Wagered Section */}
          <div className="flex h-6 items-center justify-center rounded-lg border border-gray-b bg-gray-secondary px-2.5 shadow-sm">
            <div className="flex items-center gap-1.5">
              <span className="text-xs leading-tight text-white/50">
                {isRaffle ? "SnowBalls" : "Points"}
              </span>
              <div className="h-2 w-0 border-l border-dashed border-gray-600 opacity-20" />
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase leading-tight text-gold-main">
                  {wagered >= 1_000_000
                    ? (wagered / 1_000_000).toFixed(2) + "M"
                    : wagered >= 1_000
                      ? (wagered / 1_000).toFixed(2) + "K"
                      : wagered}
                </span>
              </div>
            </div>
          </div>

          {/* Prize Section */}
          <div className="flex items-center gap-2">
            <div className="flex w-32 items-center justify-center gap-1 rounded-md bg-gray-secondary px-2 py-1 text-center text-sm font-thin text-foreground shadow-inner-sm">
              <Icons.Coin className="size-3.5" />
              <span className="text-white">
                {prize >= 1_000_000
                  ? (prize / 1_000_000).toFixed(2) + "M"
                  : prize >= 1_000
                    ? (prize / 1_000).toFixed(2) + "K"
                    : prize}{" "}
              </span>
              Coins
            </div>
          </div>
        </div>
      </div>
    </LoadingWrapper>
  );
};

const OtherEntriesNormal = () => {
  const { leaderboard } = useLeaderboardContext();
  const { isMobile } = useAppStore(
    useShallow((state) => ({ isMobile: state.isMobile })),
  );

  const entries: LeaderboardEntry[] = (
    leaderboard && leaderboard.entries.length > 0
      ? [...leaderboard.entries].splice(isMobile ? 0 : 3)
      : []
  ) as LeaderboardEntry[];

  const placeholders: LeaderboardEntry[] = new Array(
    isMobile ? 20 : 17 - entries.length,
  )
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

  return (
    <>
      {filledEntries.map((entry, index) => (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          key={index}
        >
          <LeaderboardEntryComponent
            key={entry.userId}
            entry={entry}
            rank={index + (isMobile ? 0 : 3) + 1}
            isRaffle={false}
            prize={getPrizeForPosition(
              leaderboard?.prize ?? 3000,
              index + (isMobile ? 0 : 3),
            )}
          />
        </motion.div>
      ))}
    </>
  );
};

const OtherEntriesRaffle = () => {
  const { leaderboard } = useLeaderboardContext();
  const { isMobile } = useAppStore(
    useShallow((state) => ({ isMobile: state.isMobile })),
  );

  const entries: LeaderboardRaffleEntry[] = (
    leaderboard && leaderboard.entries.length > 0
      ? [...leaderboard.entries].splice(isMobile ? 0 : 3)
      : []
  ) as LeaderboardRaffleEntry[];

  const placeholders: LeaderboardRaffleEntry[] = new Array(
    isMobile ? 7 : 4 - entries.length,
  )
    .fill(null)
    .map(() => ({
      tickets: 1,
      totalWageredDuring: 1,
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
      userId: Math.random().toString(),
    }));

  const filledEntries = [...entries, ...placeholders];

  return (
    <>
      {filledEntries.map((entry, index) => (
        <LeaderboardEntryComponent
          key={entry.userId}
          entry={entry}
          rank={index + (isMobile ? 0 : 3) + 1}
          isRaffle
          prize={getPrizeForPosition(
            leaderboard?.prize ?? 3000,
            index + (isMobile ? 0 : 3),
          )}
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
