import { create } from "zustand";

import type { LeaderboardStore } from "./types";

const useLeaderboardStore = create<LeaderboardStore>((set) => ({
  leaderboard: null,
  loading: true,
  leaderboardEndDate: "",
  raffleEndDate: "",
  isRaffle: false,
  ticketInfo: null,
}));

export { useLeaderboardStore };
