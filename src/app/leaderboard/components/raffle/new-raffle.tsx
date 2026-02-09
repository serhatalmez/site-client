"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

import { useLeaderboardStore } from "@/features/leaderboard/store";
import type { LeaderboardEntryForTable } from "@/features/leaderboard/types";

import { RAFFLE_PRIZE_DISTRIBUTION } from "@/features/leaderboard/constants";
import { LevelTier } from "@/types/level";
import { LBHeaderTimer } from "../lb-header-timer";
import { LeaderboardEntriesTable } from "../leaderboard-entries";
import PastRaffle from "./past-raffle";

export default function LeaderBoardNewRaffle({ endDate }: { endDate: string }) {
  const { leaderboard } = useLeaderboardStore();

  const getPrize = (index: number) =>
    leaderboard && RAFFLE_PRIZE_DISTRIBUTION
      ? RAFFLE_PRIZE_DISTRIBUTION[index]
      : 0;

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
      <Image
        src="https://cdn.csgold.bet/assets/v2/event/raffle_mafia.webp"
        alt="Mafia Raffle"
        width={246}
        height={130}
        className="z-10 md:-mt-24"
      />
      <div className="z-10 flex w-full items-center justify-center">
        <LBHeaderTimer endDate={endDate || null} />
      </div>
      <div className="absolute top-[185px] -ml-14 flex h-[368px] w-[600px] animate-[floating_3s_infinite] items-center justify-center max-md:top-[230px] max-md:-ml-4 max-md:h-[306px] max-md:w-[500px]">
        <Image
          src="https://cdn.csgold.bet/assets/v2/lb/rf_tickets.webp"
          alt="Tickets"
          fill
        />
      </div>
      <div className="relative -mt-12 flex h-[355px] w-[315px] items-center justify-center max-md:size-[250px]">
        {/* i used img here as next/image doesnt allow this */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src="/assets/leaderboards/raffle-day-0.webp"
          alt="Raffle Day 0"
          className="user-select-none pointer-events-none size-full object-contain"
        />
      </div>

      <div className="relative flex size-full flex-col items-center justify-center gap-2.5">
        <LeaderboardEntriesTable entries={entries} />
      </div>
      <PastRaffle />
    </div>
  );
}
