interface DiceInterface {
  amount: number;
  multiplier: number;
  percentage: number;
  transactionId: number;
}

interface DiceBetInterface {
  amount: number;
  rollType: RollType;
  percentage: number;
}

interface DiceGameData {
  amount: number;
  percentage: number;
  multiplier: number;
  rollType: RollType;
  gameState: GameState;
  showDice: boolean;
  result: DiceBetResult | null;
}

interface DiceAutobetSettings {
  onWin: {
    increaseBy: number;
    type: "reset" | "increase" | "none";
  };
  onLoss: {
    increaseBy: number;
    type: "reset" | "increase" | "none";
  };
}

interface DiceBetResult extends DiceBetInterface {
  win: boolean;
  rng: number;
}

type RollType = "over" | "under";
type GameState = "idle" | "rolling" | "result";

export type {
  DiceAutobetSettings, DiceBetInterface,
  DiceBetResult, DiceGameData, DiceInterface,
  GameState, RollType
};

