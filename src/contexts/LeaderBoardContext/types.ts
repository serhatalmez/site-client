interface LeaderboardEntry {
  userId: string;
  displayName: string;
  totalWager: number;
  rank: number;
  avatar: string;
}
interface LeaderboardRaffleEntry {
  userId: string;
  displayName: string;
  ticket: number;
  rank: number;
  avatar: string;
}

interface Leaderboard {
  lastUpdated: string;
  entries: LeaderboardEntry[];
  endDate: string;
}

interface LeaderboardRaffle {
  lastUpdated: string;
  entries: LeaderboardRaffleEntry[];
  endDate: string;
}

interface LeaderboardContextType {
  leaderboard: Leaderboard | LeaderboardRaffle | null;
  loading: boolean;
  error: string | null;
  fetchLeaderboard: () => Promise<void>;
  isRaffle: boolean;
  toggleLeaderboardType: () => void;
}

export type {
  Leaderboard,
  LeaderboardEntry,
  LeaderboardContextType,
  LeaderboardRaffleEntry,
  LeaderboardRaffle,
};
