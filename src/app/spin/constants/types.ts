import type { LevelInfo } from "@/types/level";

enum ERouletteColors {
  BLACK = "BLACK",
  GOLD = "GOLD",
  RED = "RED",
  BAIT = "BAIT",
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
  username: string;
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
  provablyFair: IRoulleteProvablyFair;
}

interface IRoulleteProvablyFair {
  eosBlockId: number | null;
  serverSeed: string;
  publicSeed: string;
}

interface IRouletteHeaderProps {
  round: IRouletteRound;
  history: number[];
  counts: Record<ERouletteColors, number>;
}

interface ConfettiTriggerOptions {
  count?: number;
  color?: string;
  originX?: string;
  originY?: string;
}

export { ERouletteColors, ERouletteStates };

export type {
  ConfettiTriggerOptions,
  IRouletteBet,
  IRouletteHeaderProps,
  IRouletteRound,
  IRoulleteProvablyFair,
};
