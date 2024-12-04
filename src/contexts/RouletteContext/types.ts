import type { LevelInfo } from "@/types/level";

enum ERouletteColors {
  BLACK = "BLACK",
  GOLD = "GOLD",
  RED = "RED",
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

interface IRouletteContextProps {
  round: IRouletteRound;
  startingAt: number;
  history: number[];
  counts: Record<ERouletteColors, number>;
  betAmount: number;
  muted: boolean;
  setBetAmount: (amount: number) => void;
  placeBet: (color: ERouletteColors) => void;
  setMuted: (muted: boolean) => void;
}

export { ERouletteColors, ERouletteStates };

export type { IRouletteBet, IRouletteContextProps, IRouletteRound };
