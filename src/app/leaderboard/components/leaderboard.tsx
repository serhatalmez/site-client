import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import React, { useEffect } from "react";

import { LeaderboardEntriesTable } from "@/app/leaderboard/components/leaderboard-entries";
import { getLeaderboards } from "@/features/leaderboard/domain";
import type {
  Leaderboard,
  LeaderboardEntryForTable,
} from "@/features/leaderboard/types";

import { LevelTier } from "@/types/level";
import { settings } from "@/utils/settings";
import { LBHeaderTimer } from "./lb-header-timer";
import { TopThree } from "./leaderboard-top-three";

type LeaderboardProps = {
  data: Leaderboard;
};

const Leaderboard = ({ data }: LeaderboardProps) => {
  const leaderboard = data;
  const prizeDistribution = leaderboard?.prizeDistribution;

  const getPrize = (index: number) =>
    leaderboard && prizeDistribution ? prizeDistribution[index] : 0;

  let entries = leaderboard?.entries.map((entry, index) => ({
    ...entry,
    rank: "rank" in entry ? entry.rank : index + 1,
    prize: getPrize(index),
  })) as LeaderboardEntryForTable[];

  const placeholders = new Array(Math.max(20 - (entries?.length || 0), 0))
    .fill(null)
    .map((_, i) => ({
      isAnon: true,
      totalWager: 0,
      totalPoints: 0,
      tickets: 0,
      rank: i + (entries?.length || 0) + 1,
      prize: getPrize(i + (entries?.length || 0)),
      user: {
        placeholder: true,
        id: Math.random().toString(),
        username: "User",
        avatar: "/assets/img/avatars/anonymous.jpg",
        currentLevel: {
          level: 0,
          name: "Iron",
          tier: "Iron" as LevelTier,
          xp: 0,
          keysAmount: 0,
        },
        isAnon: false,
        xp: 0,
        role: "USER",
        steamId: null,
      },
    })) as LeaderboardEntryForTable[];

  entries = [...(entries || []), ...placeholders];

  return (
    <div className="relative flex w-full flex-col gap-6">
      <TopThree entries={entries.slice(0, 3) || []} />

      <LeaderboardEntriesTable entries={entries.slice(3)} />
    </div>
  );
};

export { Leaderboard };
