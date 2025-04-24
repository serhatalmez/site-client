import { ERouletteColors } from "@/app/spin/constants/types";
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

interface IBet {
  transactionId: number;
  totalCost: number;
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

export { ERouletteColors, ERouletteStates };

export type { IBet, IRouletteRoundResponse };
