"use client";

import {
  LeaderboardEntry,
  LeaderboardRaffleEntry,
} from "@/contexts/LeaderBoardContext/types";
import React from "react";
import Image from "next/image";
import { getPrizeForPosition } from "@/utils/getPrizeForPosition";
import { useLeaderboardContext } from "@/contexts/LeaderBoardContext";
import { LeaderboardEntryComponent } from "@/components/LeaderBoard/components/LeaderboardEntryComponent";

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
          isRaffle={true}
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
