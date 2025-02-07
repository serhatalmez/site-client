import type { IMinUser } from "@/features/user/types";
import type { LevelInfo } from "@/types/level";

interface LeaderboardEntry {
  userId: string;
  displayName: string;
  avatar: string;
  xp: number | null;
  totalWager: number;
  currentLevel: LevelInfo;
  isAnon: boolean;
}

interface LeaderboardRaffleEntry {
  userId: string;
  tickets: number;
  totalWageredDuring: number;
  user: {
    displayName: string;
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
}

interface CreatorLeaderboard {
  users: IParticipant[];
  prize: number;
  startDate: Date;
  endDate: Date;
  size: number;
  totalSize: number;
  type: "DEPOSIT" | "WAGER";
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
  loading: boolean;
  raffleEndDate: string;
  leaderboardEndDate: string;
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
  LeaderboardContextType,
  LeaderboardEntry,
  LeaderboardRaffle,
  LeaderboardRaffleEntry,
  TicketInfo,
};
