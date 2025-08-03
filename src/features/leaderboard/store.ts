import { create } from "zustand";

import type { LeaderboardStore } from "./types";

const useLeaderboardStore = create<LeaderboardStore>((set) => ({
  leaderboard: null,
  loading: true,
  leaderboardEndDate: "",
  raffleEndDate: "",
  isRaffle: false,
  ticketInfo: null,
  prizeDistribution: [4000, 2000, 1500, 1000, 800, 600, 450, 300, 250, 200],
}));

export { useLeaderboardStore };
