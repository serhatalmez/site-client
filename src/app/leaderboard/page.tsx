"use client";

import "@/app/leaderboard/page.scss";

import React from "react";

import LeaderBoard from "@/components/LeaderBoard/LeaderBoard";
import { LeaderboardContextProvider } from "@/contexts/LeaderBoardContext";

function LeaderBoardPage() {
  return (
    <LeaderboardContextProvider>
      <LeaderBoard />
    </LeaderboardContextProvider>
  );
}

export default LeaderBoardPage;
