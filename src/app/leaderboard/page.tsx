"use client";

import React from "react";
import { LeaderboardContextProvider } from "@/contexts/LeaderBoardContext";
import "@/app/leaderboard/page.scss";

import LeaderBoard from "@/components/LeaderBoard/LeaderBoard";

function LeaderBoardPage() {
  return (
    <LeaderboardContextProvider>
      <LeaderBoard />
    </LeaderboardContextProvider>
  );
}

export default LeaderBoardPage;
