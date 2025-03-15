"use client";

import { motion } from "framer-motion";
import React from "react";
import { useShallow } from "zustand/react/shallow";

import DisplayUser from "@/components/display-user";
import { Icons } from "@/constants/icons";
import type {
  LeaderboardEntry,
  LeaderboardRaffleEntry,
} from "@/contexts/LeaderBoardContext/types";
import { useAppStore } from "@/features/app/store";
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
  const { loading } = useLeaderboardStore();
  const userProfileModal = useModal(EModalType.OTHER_PROFILE);

  const formatedRank = () => {
    if (rank === 1) return `${rank}st`;
    if (rank === 2) return `${rank}nd`;
    if (rank === 3) return `${rank}rd`;
    return `${rank}th`;
  };

  const { isMobile } = useAppStore(
    useShallow((state) => ({ isMobile: state.isMobile })),
  );

  return (
    <LoadingWrapper loading={loading}>
      <div className="grid h-12 w-full grid-cols-leaderboard-grid rounded-md bg-gray-secondary px-4 shadow-lb-entries transition-transform duration-200 ease-out  hover:scale-[1.02] [&_div]:self-center">
        <div className="text-left text-sm text-gray-extra-light lg:w-6">
          {formatedRank()}
        </div>
        <div className="flex max-w-36 shrink-0 items-center justify-start gap-2 lg:max-w-full lg:gap-6">
          <DisplayUser
            user={{
              avatar,
              displayName,
              currentLevel: isRaffleEntry(entry)
                ? entry.user.currentLevel
                : entry.currentLevel,
            }}
            levelSize="sm"
            noLevel={isMobile}
            avatarSize={32}
            truncateAt={120}
            onClick={() => {
              if (isRaffleEntry(entry) && !entry.user.isAnon) {
                userProfileModal.openModal({ userId: entry.userId });
              } else if (!isRaffleEntry(entry) && !entry.isAnon) {
                userProfileModal.openModal({ userId: entry.userId });
              }
            }}
          />
        </div>
        <div className="relative flex h-6 items-center justify-end rounded-lg">
          <div className="flex justify-end gap-2">
            <span className="text-right text-sm uppercase leading-tight text-white-dark ">
              {wagered >= 1_000_000
                ? (wagered / 1_000_000).toFixed(2) + "M"
                : wagered >= 1_000
                  ? (wagered / 1_000).toFixed(2) + "K"
                  : wagered.toFixed(2)}
            </span>
          </div>
        </div>
        <div className="flex w-full flex-wrap justify-end gap-3">
          {/* Prize Section */}
          <div className="text-bold flex items-center justify-end gap-2 px-2 py-1 text-right text-sm font-semibold text-white-dark lg:w-32">
            <Icons.Coin className="size-3.5" />
            <span>
              {prize >= 1_000_000
                ? (prize / 1_000_000).toFixed(2) + "M"
                : prize >= 1_000
                  ? (prize / 1_000).toFixed(2) + "K"
                  : prize.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </LoadingWrapper>
  );
};

// with 1-2-3, using on landing page
const LeaderboardEntriesNormal = ({ size = 20 }: { size?: number }) => {
  const { leaderboard } = useLeaderboardStore();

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

  // eslint-disable-next-line no-console
  console.log("entries", entries, size - (entries?.length || 0));

  const placeholders: LeaderboardEntry[] = new Array(
    size - (entries?.length || 0),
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
      isAnon: true,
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
            rank={index + 1}
            isRaffle={false}
            prize={getPrizeForPosition(leaderboard?.prize ?? 3000, index)}
          />
        </motion.div>
      ))}
    </>
  );
};

const OtherEntriesNormal = () => {
  const { leaderboard } = useLeaderboardStore();
  const { isTablet } = useAppStore(
    useShallow((state) => ({ isTablet: state.isTablet })),
  );

  const entries: LeaderboardEntry[] = (
    leaderboard && leaderboard.entries.length > 0
      ? [...leaderboard.entries].splice(isTablet ? 0 : 3)
      : []
  ) as LeaderboardEntry[];

  const placeholders: LeaderboardEntry[] = new Array(
    isTablet ? 20 : 17 - entries.length,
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
      isAnon: true,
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
            rank={index + (isTablet ? 0 : 3) + 1}
            isRaffle={false}
            prize={getPrizeForPosition(
              leaderboard?.prize ?? 3000,
              index + (isTablet ? 0 : 3),
            )}
          />
        </motion.div>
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
          rank={index + 1}
          isRaffle
          prize={
            (leaderboard?.prize ?? 500) / (leaderboard?.entries.length ?? 20)
          }
        />
      ))}
    </>
  );
};

const OtherEntries = ({ isRaffle }: { isRaffle: boolean }) => {
  return isRaffle ? <OtherEntriesRaffle /> : <OtherEntriesNormal />;
};

export { LeaderboardEntriesNormal, OtherEntries };
