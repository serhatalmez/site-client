interface DiceInterface {
  amount: number;
  multiplier: number;
  percentage: number;
  transactionId: number;
}

interface DiceBetInterface {
  amount: number;
  multiplier: number;
  rollType: RollType;
  percentage: number;
  fastAnimation: boolean;
}

interface DiceResultBox {
  won: boolean;
  rolled: number;
}

interface DiceBetResult {
  id: number;
  won: boolean;
  targetAmount: number;
  roll: RollType;
  rolled: number;
  amount: number;
  transactionId: number;
}

interface DiceGameData {
  amount: number;
  percentage: number;
  multiplier: number;
  rollType: RollType;
  gameState: GameState;
  showDice: boolean;
  result: DiceBetResult | null;
  fastAnimation: boolean;
  previousResults: DiceResultBox[];
}

interface DiceAutobetSettings {
  stopOnWin: boolean;
  stopOnLoss: boolean;
  onWin: {
    increaseBy: number;
    action: "reset" | "increase";
  };
  onLoss: {
    increaseBy: number;
    action: "reset" | "increase";
  };
}

type RollType = "OVER" | "UNDER";
type GameState = "idle" | "rolling" | "result";

export type {
  DiceAutobetSettings,
  DiceBetInterface,
  DiceBetResult,
  DiceGameData,
  DiceInterface,
  DiceResultBox,
  GameState,
  RollType
};

