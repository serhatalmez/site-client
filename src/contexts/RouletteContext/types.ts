import { EChatRoom } from "@/features/chat/types";
import { LevelInfo } from "@/types/Level";

enum ERouletteColors {
  RED = "RED",
  GOLD = "GOLD",
  BLACK = "BLACK",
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
  startingIn: number;
  elapsed: number;
  history: number[];
  counts: Record<ERouletteColors, number>;
  betAmount: number;
  serverTime: number;
  setBetAmount: (amount: number) => void;
  placeBet: (color: ERouletteColors) => void;
}

export { ERouletteColors, ERouletteStates };

export type { IRouletteContextProps, IRouletteRound, IRouletteBet };
