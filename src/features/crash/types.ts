interface IBet {
  success: boolean;
  data: {
    id: number;
  };
}

interface ICrashRoundResponse {
  timestamp: number;
  roundId: number;
  isFinished: boolean;
  last10Crashes: number[];
  publicSeed: string;
  serverSeed: string;
  currentMultiplier: number;
  bets: Record<string, ICrashBet>;
}

interface ICrashBet {
  id: string;
  amount: number;
  autoCashout: number;
  cashedOut: number | null;
  user: {
    id: string;
    avatar: string;
    displayName: string;
  };
}

interface IRoundPreparation {
  startingAt: number;
  roundId: number;
}

enum ECrashStates {
  PREPARATION = "PREPARATION",
  ROLLING = "ROLLING",
  CRASHED = "CRASHED",
}
export { ECrashStates };

export type { IBet, ICrashRoundResponse, ICrashBet, IRoundPreparation };
