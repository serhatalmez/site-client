import { ERouletteColors } from "@/contexts/RouletteContext/types";
import type { LevelInfo } from "@/types/level";

interface IRouletteRoundResponse {
  timestamp: number;
  startingAt: number;
  roundId: number;
  isFinished: boolean;
  last10Rolls: number[];
  publicSeed: string;
  serverSeed: string;
  wobble: number;
  counts: Record<ERouletteColors, number>;
  bets: Record<ERouletteColors, Record<string, IRouletteBet>>;
  eosBlockId: number;
}

interface IRoundPreparation {
  startingAt: number;
  roundId: number;
}

interface IRoundHashedInfo {
  roundId: number;
  serverSeed: string;
  publicSeed: string;
}

interface IBet {
  success: boolean;
  data: {
    transactionId: number;
    totalCost: number;
  };
}

enum ERouletteStates {
  PREPARATION = "PREPARATION",
  SPINNING = "SPINNING",
  FINISHED = "FINISHED",
}

interface IRouletteBet {
  id: string;
  color: ERouletteColors;
  amount: number;
  avatar: string;
  displayName: string;
  currentLevel: LevelInfo;
  isAnon: boolean;
  xp: number;
  role: string;
}

interface IRouletteRound {
  id: number;
  result: number | null;
  wobble: number;
  bets: Record<ERouletteColors, Record<string, IRouletteBet>>;
  state: ERouletteStates;
}
interface RouletteStore {
  round: IRouletteRound;
  startingAt: number;
  history: number[];
  counts: Record<ERouletteColors, number>;
  betAmount: number;
  muted: boolean;
  setBetAmount: (amount: number) => void;
  placeBet: (color: ERouletteColors) => void;
  setMuted: (muted: boolean) => void;
  setHistory: (history: number[]) => void;
  setCounts: (counts: Record<ERouletteColors, number>) => void;
  setRound: (round: IRouletteRound) => void;
  setStartingAt: (startingAt: number) => void;
}

export { ERouletteColors, ERouletteStates };
export type {
  IBet,
  IRouletteBet,
  IRouletteRound,
  IRouletteRoundResponse,
  IRoundHashedInfo,
  IRoundPreparation,
  RouletteStore,
};
