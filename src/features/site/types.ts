import type { DepositData } from "@/types/google";

import type { EBattlePlayerMode } from "../battles/constants";

enum GameType {
  DICE = "DICE",
  ROULETTE = "ROULETTE",
  CASE_BATTLES = "CASE_BATTLES",
  MINES = "MINES",
  CASES = "CASES",
  UPGRADER = "UPGRADER",
  MATCH_BETTING = "MATCH_BETTING",
}

interface CaseTimingsInterface {
  IDLE_DURATION: number;
  NORMAL_SPIN: number;
  NORMAL_DELAY: number;
  GOLDEN_SPIN: number;
  GOLDEN_DELAY: number;
  FAST_SPIN: number;
  FAST_DELAY: number;
  FAST_GOLDEN_SPIN: number;
  FAST_GOLDEN_DELAY: number;
  POST_GAME_SPIN: number;
  POST_GAME_DELAY: number;
  CENTER_DELAY: number;
  GOLDEN_ANIMATION: number;
  COUNTDOWN: number;
}

interface SpinTimingsInterface {
  delay: number;
  spin: number;
}

interface UpgraderTimingsInterface {
  FAST_SPIN: number;
  NORMAL_SPIN: number;
}

interface IServerInfo {
  onlineCount: number;
  minBet: {
    ROULETTE: number;
    UPGRADER: number;
    MINES: number;
    DICE: number;
  };
  maxBet: {
    DICE: number;
    MINES: number;
    UPGRADER: number;
    ROULETTE: {
      GOLD: number;
      RED: number;
      BLACK: number;
      BAIT: number;
    };
    CASES: {
      [EBattlePlayerMode.ONE_V_ONE]: number;
      [EBattlePlayerMode.ONE_V_ONE_V_ONE]: number;
      [EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: number;
      [EBattlePlayerMode.TWO_V_TWO]: number;
      [EBattlePlayerMode.THREE_V_THREE]: number;
    };
  };
  maxPayout: {
    ROULETTE: number;
    BATTLES: {
      ROUND: number;
      USER: number;
    };
  };
  spinTimings: SpinTimingsInterface;
  caseTimings: CaseTimingsInterface;
  upgraderTimings: UpgraderTimingsInterface;
  blockedCountry: string | null;
  region: string;
  houseEdge: Record<GameType, number>;
  cloudflare_siteKey: string;
  depositNotifications: DepositData[];
}

export type { CaseTimingsInterface, IServerInfo };

  export { GameType };

