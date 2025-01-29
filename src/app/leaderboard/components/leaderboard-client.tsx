"use client";

import React from "react";

import { LeaderBoardWrapper } from "@/app/leaderboard/components/leaderboard";
import { LeaderboardContextProvider } from "@/contexts/LeaderBoardContext";

function LeaderBoardClient() {
  return (
    <LeaderboardContextProvider>
      <LeaderBoardWrapper />
    </LeaderboardContextProvider>
  );
}

export default LeaderBoardClient;
