import type { IMinUser } from "@/features/user/types";
import type { LevelInfo } from "@/types/level";

type EventVariant = "DAILY" | "WEEKLY";

interface LeaderboardEntry {
  totalWager: number;
  totalPoints: number;
  user: {
    id: string;
    username: string;
    avatar: string;
    xp: number;
    currentLevel: LevelInfo;
    isAnon: boolean;
    placeholder?: boolean;
  };
  rank: number;
}

interface LeaderboardRaffleEntry {
  tickets: number;
  totalWager: number;
  user: {
    id: string;
    username: string;
    avatar: string;
    xp: number;
    currentLevel: LevelInfo;
    isAnon: boolean;
    placeholder?: boolean;
  };
}

interface LeaderboardEntryForTable
  extends LeaderboardEntry, LeaderboardRaffleEntry {
  rank: number;
  prize: number;
}

export interface LeaderboardStore {
  leaderboards: Leaderboard[];
}

interface Leaderboard {
  entries: LeaderboardEntry[];
  endDate: string;
  prizeDistribution: number[];
  name: string;
  type: EventVariant;
  metadata?: {
    description?: string;
  };
}

interface LeaderboardMinDetails {
  endDate: string;
  prizeDistribution: number[];
  name: string;
}

interface LeaderboardRaffleMinDetails {
  endDate: string;
  prize: number;
}

interface LeaderboardRaffle {
  serverSeed: string;
  publicSeed: string;
  entries: LeaderboardRaffleEntry[];
  prize: number;
}

interface IParticipant {
  totalAmount: string;
  user: IMinUser;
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
  EventVariant,
  CreatorLeaderboard,
  IParticipant,
  Leaderboard,
  LeaderboardEntry,
  LeaderboardEntryForTable,
  LeaderboardMinDetails,
  LeaderboardRaffle,
  LeaderboardRaffleEntry,
  LeaderboardRaffleMinDetails,
  TicketInfo,
};
