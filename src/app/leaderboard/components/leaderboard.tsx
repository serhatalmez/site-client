import { useQuery } from "@tanstack/react-query";
import React, { useEffect } from "react";

import { LeaderboardEntriesTable } from "@/app/leaderboard/components/leaderboard-entries";
import { getLeaderboard } from "@/features/leaderboard/domain";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import type { LeaderboardEntryForTable } from "@/features/leaderboard/types";

import { TopThreeWrapper } from "./leaderboard-top-three";

const Leaderboard = () => {
  const { data: leaderboardResponse } = useQuery({
    queryKey: ["leaderboard"],
    queryFn: getLeaderboard,
  });

  useEffect(() => {
    if (leaderboardResponse && leaderboardResponse.data) {
      useLeaderboardStore.setState({
        leaderboard: leaderboardResponse.data,
        leaderboardEndDate: leaderboardResponse.data.endDate,
        loading: false,
        isRaffle: false,
      });
    }
  }, [leaderboardResponse]);

  // useEffect(() => {
  //   const updateTimeRemaining = () => {
  //     setTimeRemaining(getTimeRemaining());
  //   };

  //   updateTimeRemaining();
  //   const timer = setInterval(updateTimeRemaining, 1000);

  //   return () => clearInterval(timer);
  // }, [getTimeRemaining]);

  const { leaderboard, prizeDistribution } = useLeaderboardStore();

  const getPrize = (index: number) =>
    leaderboard && prizeDistribution ? prizeDistribution[index] : 0;

  let entries = leaderboard?.entries.map((entry, index) => ({
    ...entry,
    rank: index + 1,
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
          Level: 0,
          Tier: "Gladiator",
          XP: 0,
        },
        isAnon: false,
        xp: 0,
      },
    })) as LeaderboardEntryForTable[];

  entries = [...(entries || []), ...placeholders];

  return (
    <div className="flex w-full flex-col">
      <div className="relative">
        <TopThreeWrapper entries={entries.slice(0, 3) || []} />

        <div className="flex flex-col gap-2.5 max-md:mt-96 lg:mt-96">
          <LeaderboardEntriesTable
            entries={entries.slice(3)}
            isRaffle={false}
          />
        </div>
      </div>
    </div>
  );
};

export { Leaderboard };
