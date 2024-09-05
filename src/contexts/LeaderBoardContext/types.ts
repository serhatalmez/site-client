interface LeaderboardEntry {
  userId: string;
  displayName: string;
  totalWager: number;
  rank: number;
  avatar: string;
}

interface Leaderboard {
  lastUpdated: string;
  entries: LeaderboardEntry[];
}

interface LeaderboardContextType {
  leaderboard: Leaderboard | null;
  loading: boolean;
  error: string | null;
  fetchLeaderboard: () => Promise<void>;
}

export type { Leaderboard, LeaderboardEntry, LeaderboardContextType };
