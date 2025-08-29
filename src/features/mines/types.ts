import type { MinesGameStates } from "./constants";

interface MinesBetResponse {
  success: boolean;
  data: null;
}

interface MinesInterface {
  state: MinesGameStates;
  amount: number;
  multiplier: number;
  minesCount: number;
  mines: number[];
  rounds: MinesRoundInterface[];
  transactionId: number;
  currentMultiplier: number | null;
  nextMultiplier: number;
}

interface MinesRoundInterface {
  field: number;
  currentPayoutMultiplier: number;
  nextPayoutMultiplier: number | null;
}

interface MinesSessionResponse {
  success: boolean;
  data: null;
}

interface RoundStateInterface {
  betAmount: number;
  minesCount: number;
  mines: number[];
  currentMultiplier: number;
  nextMultiplier: number;
  revealedTiles: number[];
  pendingTiles: number[];
  isPostGame: boolean;
  isBusted?: boolean;
  state: MinesGameStates;
}

export type {
  MinesBetResponse,
  MinesInterface,
  MinesRoundInterface,
  MinesSessionResponse,
  RoundStateInterface,
};
