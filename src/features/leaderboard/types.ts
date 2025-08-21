import type { IMinUser } from "@/features/user/types";
import type { LevelInfo } from "@/types/level";

interface LeaderboardEntry {
  userId: string;
  username: string;
  avatar: string;
  xp: number | null;
  totalWager: number;
  totalWageredCoins: number;
  currentLevel: LevelInfo;
  isAnon: boolean;
}

export interface LeaderboardStore {
  leaderboard: Leaderboard | LeaderboardRaffle | null;
  loading: boolean;
  leaderboardEndDate: string;
  raffleEndDate: string;
  isRaffle: boolean;
  ticketInfo: TicketInfo | null;
  prizeDistribution: number[];
}

interface LeaderboardRaffleEntry {
  userId: string;
  tickets: number;
  totalWageredDuring: number;
  totalWageredCoins: number;
  user: {
    username: string;
    avatar: string;
    xp: number;
    currentLevel: LevelInfo;
    isAnon: boolean;
  };
}

interface Leaderboard {
  lastUpdated: string;
  entries: LeaderboardEntry[];
  endDate: string;
  prize: number;
  name: string;
}

interface LeaderboardRaffle {
  serverSeed: string;
  publicSeed: string;
  entries: LeaderboardRaffleEntry[];
  prize: number;
}

interface IParticipant extends IMinUser {
  totalAmount: number;
  totalWageredCoins: number;
}

interface CreatorLeaderboard {
  users: IParticipant[];
  start: string;
  end: string;
  size: number;
  description: string;
  prizeDistribution: number[];
  totalSize: number;
  affiliate: IMinUser;
}

interface TicketInfo {
  tickets: number;
  amountWagered: number;
  position: number | null;
  serverSeed: string;
  endDate: string;
  prize: number;
}

export type {
  CreatorLeaderboard,
  IParticipant,
  Leaderboard,
  LeaderboardEntry,
  LeaderboardRaffle,
  LeaderboardRaffleEntry,
  TicketInfo,
};
