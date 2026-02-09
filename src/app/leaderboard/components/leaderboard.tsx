import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import React, { useEffect } from "react";

import { LeaderboardEntriesTable } from "@/app/leaderboard/components/leaderboard-entries";
import { getLeaderboard } from "@/features/leaderboard/domain";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import type { LeaderboardEntryForTable } from "@/features/leaderboard/types";

import { LevelTier } from "@/types/level";
import { settings } from "@/utils/settings";
import { LBHeaderTimer } from "./lb-header-timer";
import { TopThree } from "./leaderboard-top-three";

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
      },
    })) as LeaderboardEntryForTable[];

  entries = [...(entries || []), ...placeholders];

  const preloadImages = () => {
    const images = [
      "https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg",
      "https://cdn.csgold.bet/assets/v2/lb/coin_tilted.webp",
      "https://cdn.csgold.bet/assets/v2/lb/golden_kings_fullsize.webp",
      "https://cdn.csgold.bet/assets/v2/lb/rf_tickets.webp",
      "https://cdn.csgold.bet/assets/v2/lb/kings.webp",
      "https://cdn.csgold.bet/assets/v2/lb/raffle.webp",
      "https://cdn.csgold.bet/assets/v2/lb/card_1.png",
      "https://cdn.csgold.bet/assets/v2/lb/card_2.png",
      "https://cdn.csgold.bet/assets/v2/lb/card_3.png",
    ];
    images.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  };

  useEffect(() => {
    preloadImages();
  }, []);
  return (
    <div className="relative flex w-full flex-col">
      <div className="relative -mt-20 flex w-full flex-col items-center justify-center gap-6 max-md:mt-0 pointer-events-none">
        <div className="absolute top-4 z-0 h-40 w-[400px]">
          <Image
            src="https://cdn.csgold.bet/assets/v2/lb/coin_tilted.webp"
            alt="Coin Tilted"
            width={40}
            height={40}
            className="absolute bottom-10 right-12 rotate-[-15.3deg] animate-[floating_3s_infinite] opacity-30 delay-0"
          />
          <Image
            src="https://cdn.csgold.bet/assets/v2/lb/coin_tilted.webp"
            alt="Coin Tilted"
            width={18}
            height={18}
            className="absolute right-24 top-4 rotate-[103.62deg] animate-[floating_3s_infinite] opacity-20 delay-1000"
          />
          <Image
            src="https://cdn.csgold.bet/assets/v2/lb/coin_tilted.webp"
            alt="Coin Tilted"
            width={35}
            height={35}
            className="absolute left-14 top-8 rotate-[103.62deg] animate-[floating_3s_infinite] opacity-20 delay-300"
          />
        </div>
        <Image
          src={
            settings.eventMode === "xmas"
              ? "https://cdn.csgold.bet/assets/v2/lb/christmas_kings_fullsize.webp"
              : "https://cdn.csgold.bet/assets/v2/lb/golden_kings_fullsize.webp"
          }
          alt="Golden Kings"
          width={246}
          height={130}
          className="z-10"
        />
        <LBHeaderTimer endDate={leaderboardResponse?.data?.endDate || null} />
      </div>

      <div className="relative max-md:mt-12 xl:mt-12">
        <TopThree entries={entries.slice(0, 3) || []} />

        <div className="mt-96 flex flex-col gap-2.5">
          <LeaderboardEntriesTable entries={entries.slice(3)} />
        </div>
      </div>
    </div>
  );
};

export { Leaderboard };

