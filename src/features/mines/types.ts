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

export type {
  MinesBetResponse,
  MinesInterface,
  MinesRoundInterface,
  MinesSessionResponse,
};
