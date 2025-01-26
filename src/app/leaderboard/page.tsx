"use client";

import React from "react";

import { LeaderBoard } from "@/app/leaderboard/components/leaderboard";
import { LeaderboardContextProvider } from "@/contexts/LeaderBoardContext";

function LeaderBoardPage() {
  return (
    <LeaderboardContextProvider>
      <LeaderBoard />
    </LeaderboardContextProvider>
  );
}

export default LeaderBoardPage;
