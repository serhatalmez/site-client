import type { LevelInfo } from "@/types/level";

enum RouletteColorsEnum {
  BLACK = "BLACK",
  GOLD = "GOLD",
  RED = "RED",
  BAIT = "BAIT",
}

interface RoulleteProvablyFair {
  eosBlockId: number | null;
  serverSeed: string;
  publicSeed: string;
}

interface RouletteRound {
  id: number;
  result: number | null;
  wobble: number;
  bets: Record<RouletteColorsEnum, Record<string, RouletteBet>>;
  state: RouletteStatesEnum;
  provablyFair: RoulleteProvablyFair;
}

interface RouletteRoundResponse {
  timestamp: number;
  startingAt: number;
  createdAt: number;
  roundId: number;
  isFinished: boolean;
  last10Rolls: number[];
  publicSeed: string;
  serverSeed: string;
  wobble: number;
  counts: Record<RouletteColorsEnum, number>;
  bets: Record<RouletteColorsEnum, Record<string, RouletteBet>>;
  eosBlockId: number;
}

interface RoulettePlaceBetResponse {
  transactionId: number;
  totalCost: number;
}

enum RouletteStatesEnum {
  PREPARATION = "PREPARATION",
  FINISHED = "FINISHED",
  SPINNING = "SPINNING",
}

interface RouletteBet {
  id: string;
  color: RouletteColorsEnum;
  amount: number;
  avatar: string;
  username: string;
  currentLevel: LevelInfo;
  isAnon: boolean;
  xp: number;
  role: string;
}

export { RouletteColorsEnum, RouletteStatesEnum };

export type {
  RouletteBet,
  RoulettePlaceBetResponse,
  RouletteRound,
  RouletteRoundResponse,
  RoulleteProvablyFair,
};
