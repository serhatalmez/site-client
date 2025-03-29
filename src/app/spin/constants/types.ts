import type { LevelInfo } from "@/types/level";

enum ERouletteColors {
  BLACK = "BLACK",
  GOLD = "GOLD",
  RED = "RED",
  BAIT = "BAIT",
}

const ERouletteColorsMultiplier: Record<ERouletteColors, number> = {
  [ERouletteColors.BLACK]: 2,
  [ERouletteColors.RED]: 2,
  [ERouletteColors.GOLD]: 14,
  [ERouletteColors.BAIT]: 7,
};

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
  provablyFair: IRoulleteProvablyFair;
}

interface IRoulleteProvablyFair {
  eosBlockId: number | null;
  serverSeed: string;
  publicSeed: string;
}

interface IRouletteContextProps {
  round: IRouletteRound;
  startingAt: number;
  history: number[];
  counts: Record<ERouletteColors, number>;
  betAmount: number;
  setBetAmount: (amount: number) => void;
  placeBet: (color: ERouletteColors) => void;
}

interface IRouletteHeaderProps {
  round: IRouletteRound;
  history: number[];
  counts: Record<ERouletteColors, number>;
}

export { ERouletteColors, ERouletteStates };

export type {
  IRouletteBet,
  IRouletteContextProps,
  IRouletteHeaderProps,
  IRouletteRound,
  IRoulleteProvablyFair,
};

export { ERouletteColorsMultiplier };
