import type { LevelInfo } from "@/types/level";

interface LeaderboardStore {
  leaderboard: Leaderboard | LeaderboardRaffle | null;
  loading: boolean;
  leaderboardEndDate: string;
  raffleEndDate: string;
  isRaffle: boolean;
  ticketInfo: TicketInfo | null;
  prizeDistribution: number[];
}

interface Leaderboard {
  lastUpdated: string;
  entries: LeaderboardEntry[];
  endDate: string;
  name: string;
  prize?: number;
  prizeDistribution?: number[];
}

interface LeaderboardEntry {
  userId: string;
  username: string;
  avatar: string;
  xp: number | null;
  totalWager: number;
  currentLevel: LevelInfo;
  isAnon: boolean;
}

interface LeaderboardRaffle {
  serverSeed: string;
  publicSeed: string;
  entries: LeaderboardRaffleEntry[];
  prize: number;
  prizeDistribution?: number[];
}

interface LeaderboardRaffleEntry {
  userId: string;
  tickets: number;
  totalWageredDuring: number;
  user: {
    username: string;
    avatar: string;
    xp: number;
    currentLevel: LevelInfo;
    isAnon: boolean;
  };
}

interface TicketInfo {
  tickets: number;
  amountWagered: number;
  position: number | null;
  serverSeed: string;
  endDate: string;
  prize: number;
}

export type { LeaderboardRaffle, LeaderboardStore };
