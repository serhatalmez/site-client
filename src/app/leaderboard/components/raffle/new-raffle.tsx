"use client";
import { useEffect, useRef } from "react";

import { useLeaderboardStore } from "@/features/leaderboard/store";
import type { LeaderboardEntryForTable } from "@/features/leaderboard/types";

import { LBHeaderTimer } from "../lb-header-timer";
import { LeaderboardEntriesTable } from "../leaderboard-entries";
import PastRaffle from "./past-raffle";

export default function LeaderBoardNewRaffle({ endDate }: { endDate: string }) {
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

  const getDaysSinceStart = () => {
    const now = new Date();
    const end = new Date(endDate);
    const daysInAWeek = 7;

    const msInDay = 1000 * 60 * 60 * 24;
    const daysUntilEnd = Math.floor((end.getTime() - now.getTime()) / msInDay);
    const daysSinceStart = Math.max(0, daysInAWeek - daysUntilEnd);
    return Math.min(daysSinceStart, 6);
  };

  const maxFrame = getDaysSinceStart();
  const imgRef = useRef<HTMLImageElement>(null);
  const frameRef = useRef(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (frameRef.current < maxFrame) {
        frameRef.current += 1;
        const img = imgRef.current;
        if (img) {
          img.src = `/assets/leaderboards/raffle-day-${frameRef.current}.webp`;
          img.alt = `Raffle Day ${frameRef.current}`;
        }
      } else if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }, 250);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [maxFrame]);

  return (
    <div className="flex size-full flex-col items-center justify-center gap-12 text-white">
      <div className="flex w-full flex-col items-center justify-center gap-6">
        <LBHeaderTimer endDate={endDate || null} />
      </div>
      <div className="relative mb-12 flex size-[400px] items-center justify-center max-md:mb-8 max-md:size-[250px]">
        {/* i used img here as next/image doesnt allow this */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src="/assets/leaderboards/raffle-day-0.webp"
          alt="Raffle Day 0"
          className="user-select-none pointer-events-none size-full object-contain"
        />
        <div className="absolute -bottom-2 left-20 size-36 rounded-full bg-[#da1818] opacity-90 mix-blend-color-dodge blur-[134px]" />
        <div className="absolute -bottom-0 left-28 size-28 rounded-full bg-[#da1818] opacity-90 mix-blend-color-dodge blur-[134px]" />
      </div>

      <div className="relative flex size-full flex-col items-center justify-center gap-2.5">
        <LeaderboardEntriesTable isRaffle={true} entries={entries} />
      </div>
      <PastRaffle />
    </div>
  );
}
