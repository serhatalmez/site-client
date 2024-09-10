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
  fetchRegularLeaderboard: () => void;
  fetchRaffleBoard: () => void;
  fetchTicketInfo: () => void;
  isRaffle: boolean;
  isTicketScreen: boolean;
  toggleTicketScreen: () => void;
  ticketInfo: TicketInfo | null;
  endDate: string;
  loading: boolean;
  error: string | null;
}

interface TicketInfo {
  tickets: number;
  amountWagered: number;
  position: number | null;
  endDate: string;
}
export type {
  Leaderboard,
  LeaderboardEntry,
  LeaderboardContextType,
  LeaderboardRaffleEntry,
  LeaderboardRaffle,
  TicketInfo,
};
