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

  return (
    <LoadingWrapper loading={loading}>
      <div className="flex h-12 w-full justify-between rounded-md bg-gray-secondary p-2 px-3 shadow-lb-entries transition-transform duration-200 ease-out hover:scale-[1.02] lg:gap-3 lg:px-4">
        <div className="flex max-w-36 shrink-0 items-center gap-2 lg:max-w-full lg:gap-6">
          <div className="text-center text-sm text-white lg:w-6">{rank}</div>
          <DisplayUser
            user={{
              avatar,
              displayName,
              currentLevel: isRaffleEntry(entry)
                ? entry.user.currentLevel
                : entry.currentLevel,
            }}
            levelSize="sm"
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
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative z-10 flex h-6 items-center justify-center rounded-lg border border-gray-lighter bg-gray-dark px-2.5 shadow-sm">
            <div className="flex items-center gap-1.5">
              <span className="text-xs leading-tight text-white/50">
                Points
              </span>
              <div className="h-2 w-0 border-l border-dashed border-gray-600 opacity-20" />
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase leading-tight text-gold-main">
                  {wagered >= 1_000_000
                    ? (wagered / 1_000_000).toFixed(2) + "M"
                    : wagered >= 1_000
                      ? (wagered / 1_000).toFixed(2) + "K"
                      : wagered.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Prize Section */}
          <div className="flex w-fit items-center gap-2">
            <div className="flex items-center justify-end gap-1 px-2 py-1 text-right text-sm font-semibold text-gold-main lg:w-32">
              <Icons.Coin className="size-3.5" />
              <span className="text-gold-main">
                {prize >= 1_000_000
                  ? (prize / 1_000_000).toFixed(2) + "M"
                  : prize >= 1_000
                    ? (prize / 1_000).toFixed(2) + "K"
                    : prize}
              </span>
              Coins
            </div>
          </div>
        </div>
      </div>
    </LoadingWrapper>
  );
};

// with 1-2-3, using on landing page
const LeaderboardEntriesNormal = ({ size = 20 }: { size?: number }) => {
  const { leaderboard } = useLeaderboardStore();
  const entries: LeaderboardEntry[] = (
    leaderboard && leaderboard.entries.length > 0
      ? [...leaderboard.entries].splice(0)
      : []
  ) as LeaderboardEntry[];

  const placeholders: LeaderboardEntry[] = new Array(size - entries.length)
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

  const placeholders: LeaderboardRaffleEntry[] = new Array(20 - entries?.length)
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
