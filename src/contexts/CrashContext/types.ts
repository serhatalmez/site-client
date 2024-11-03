import type { ECrashStates, ICrashBet } from "@/features/crash/types";

interface ICrashRound {
  id: number;
  state: ECrashStates;
  result: number | null;
  currentMultiplier: number;
  bets: Record<string, ICrashBet>;
}

interface ICrashContextProps {
  round: ICrashRound;
  startingAt: number;
  history: number[];
  betAmount: number;
  setBetAmount: (amount: number) => void;
  autoCashOut: number | null;
  setAutoCashOut: (amount: number | null) => void;
  placeBet: () => Promise<void>;
  cashOut: () => Promise<void>;
}

export type { ICrashContextProps, ICrashRound };
