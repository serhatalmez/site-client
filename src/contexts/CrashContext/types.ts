import { ECrashStates, ICrashBet } from "@/features/crash/types";

interface ICrashRound {
  id: number;
  state: ECrashStates;
  result: number | null;
  currentMultiplier: number;
  bets: Record<string, ICrashBet>;
}

interface ICrashContextProps {
  round: ICrashRound;
  history: number[];
  betAmount: number;
  setBetAmount: (amount: number) => void;
  autoCashout: number;
  setAutoCashout: (amount: number) => void;
  placeBet: () => Promise<void>;
  cashout: () => Promise<void>;
}

export type { ICrashRound, ICrashContextProps };
