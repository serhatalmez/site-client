interface IBet {
  success: boolean;
  data: {
    id: number;
  };
}

interface ICrashRoundResponse {
  isFinished: boolean;
  bets: Record<string, ICrashBet>;
  roundId: number;
  serverSeed: string;
  publicSeed: string;
  last10Multipliers: number[];
  currentMultiplier: number;
  timestamp: number;
}

interface ICrashBet {
  user: {
    id: string;
    displayName: string;
    avatar: string;
    xp: number;
  };
  amount: number;
  autoCashOut: number;
  cashedOutAt?: number;
}

interface IRoundPreparation {
  startingAt: number;
  roundId: number;
}

interface ICrashSetMultiplier {
  roundId: number;
  currentMultiplier: number;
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
  ICrashRoundResponse,
  ICrashBet,
  IRoundPreparation,
  ICrashSetMultiplier,
  ICrashCashOut,
};
