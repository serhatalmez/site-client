"use client";

import React from "react";

import { LeaderBoard } from "@/app/leaderboard/components/leaderboard";
import { LeaderboardRulesModal } from "@/components/modals/leaderboard-info";
import { RaffleLeaderboardModal } from "@/components/modals/raffleboard-info";
import { LeaderboardContextProvider } from "@/contexts/LeaderBoardContext";

function LeaderBoardPage() {
  return (
    <LeaderboardContextProvider>
      <RaffleLeaderboardModal />
      <LeaderboardRulesModal />
      <LeaderBoard />
    </LeaderboardContextProvider>
  );
}

export default LeaderBoardPage;
