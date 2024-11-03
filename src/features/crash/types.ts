import type { LevelInfo } from "@/types/Level";

interface IBet {
  success: boolean;
  data: {
    id: number;
  };
}

interface ICrashRoundResponse {
  isFinished: boolean;
  serverTime: number;
  bets: Record<string, ICrashBet>;
  roundId: number;
  serverSeed: string;
  publicSeed: string;
  last10Multipliers: number[];
  currentMultiplier: number;
  timestamp: number;
}

interface ICrashBet {
  id: string;
  displayName: string;
  avatar: string;
  xp: number;
  currentLevel: LevelInfo;
  amount: number;
  isAnon: boolean;
  autoCashOut: number;
  cashedOutAt?: number;
}

interface IRoundPreparation {
  startingAt: number;
  serverTime: number;
  roundId: number;
}

interface ICrashSetMultiplier {
  roundId: number;
  multiplier: number;
}

interface ICrashCashOut {
  userId: string;
  multiplier: number;
}

enum ECrashStates {
  PREPARATION = "PREPARATION",
  ROLLING = "ROLLING",
  CRASHED = "CRASHED",
}

export { ECrashStates };

export type {
  IBet,
  ICrashBet,
  ICrashCashOut,
  ICrashRoundResponse,
  ICrashSetMultiplier,
  IRoundPreparation,
};
