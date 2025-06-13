interface IMaintenance {
  id: number;
  title: string;
  description: string;
  expiresAt: string;
  isActive: boolean;
}

enum GameType {
  ROULETTE = "ROULETTE",
  CASE_BATTLES = "CASE_BATTLES",
  CASES = "CASES",
  PLINKO = "PLINKO",
}

interface RoundTimingsInterface {
  NORMAL_SPIN: number;
  NORMAL_DELAY: number;

  GOLDEN_SPIN: number;
  GOLDEN_DELAY: number;

  FAST_SPIN: number;
  FAST_DELAY: number;

  FAST_GOLDEN_SPIN: number;
  FAST_GOLDEN_DELAY: number;

  GOLDEN_ANIMATION: number;

  CENTER_DELAY: number;

  COUNTDOWN: number;
  POST_GAME_SPIN: number;
}

interface IServerInfo {
  time: {
    serverTime: number;
    serverTimeISO: string;
    diff: number;
  };
  onlines: {
    chat: number;
  };
  minBet: {
    ROULETTE: number;
    COINFLIP: number;
    PLINKO: number;
  };
  maxBet: {
    MINES: number;
    ROULETTE: {
      GOLD: number;
      RED: number;
      BLACK: number;
      BAIT: number;
    };
    BATTLES: {
      USER: number;
      ROUND: number;
    };
    PLINKO: {
      EASY: {
        "8": number;
        "10": number;
        "12": number;
        "14": number;
        "16": number;
      };
      MEDIUM: {
        "8": number;
        "10": number;
        "12": number;
        "14": number;
        "16": number;
      };
      HARD: {
        "8": number;
        "10": number;
        "12": number;
        "14": number;
        "16": number;
      };
    };
  };
  maxPayout: {
    ROULETTE: number;
    BATTLES: {
      ROUND: number;
      USER: number;
    };
    PLINKO: number;
  };
  spinnerTimings: RoundTimingsInterface;
  maintenances: IMaintenance[];
  blockedCountry: string | null;
  region: string;
  houseEdge: Record<GameType, number>;
  cloudflare_siteKey: string;
}

export type { IMaintenance, IServerInfo };

export { GameType };
