"use client";

import "@/app/leaderboard/page.scss";

import React from "react";

import { LeaderBoard } from "@/components/LeaderBoard/LeaderBoard";
import { LeaderboardRulesModal } from "@/components/Modals/InfoBoards/LeaderBoardRules";
import { RaffleLeaderboardModal } from "@/components/Modals/InfoBoards/RaffleBoardRules";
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
