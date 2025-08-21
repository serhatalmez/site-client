type UpgraderResultType = "selected" | "success" | "fail" | "empty";
type RollType = "UNDER" | "OVER";

interface UpgraderResultComponentProps {
  type: UpgraderResultType;
  skinValue?: number | null;
  selectedSkin?: UpgraderSkinInterface | null;
  clearSkin: () => void;
}

interface UpgraderInputProps {
  // bet related props
  amount: number;
  setAmount: (amount: number) => void;
  minBet: number;
  maxBet: number;
  disabled: boolean;
  // multiplier related props
  multiplier: number;
  // roll related props
  rollType: RollType;
  setRollType: (type: RollType) => void;
  odds?: number;
  fastMode: boolean;
  setFastMode: (value: boolean) => void;
  // skin related props
  skinValue?: number | null;

  // function to handle play action
  handlePlay?: () => void;
  setOdds: (odds: number) => void;
  inputDisabled: boolean;
  tempValue: number;
  setTempValue: (value: number) => void;
}

interface UpgraderBet {
  amount: number;
  targetSkinId: number;
  rollType: RollType;
  fastAnimation: boolean;
}

interface UpgraderGameInfo {
  rolling: boolean;
  finished: boolean;
  winningGame: boolean;
  fastAnimation: boolean;
}

interface UpgraderBetResponseInterface {
  id: number;
  won: boolean;
  rolled: number;
  multiplier: number;
  targetPrice: number;
  targetSkinId: number;
  roll: RollType;
  amount: number;
}

interface UpgraderSkinInterface {
  id: number;
  name: string | null;
  imageUrl: string | null;
  price: number;
  color?: string;
}

export type {
  RollType,
  UpgraderBet,
  UpgraderBetResponseInterface,
  UpgraderGameInfo,
  UpgraderInputProps,
  UpgraderResultComponentProps,
  UpgraderResultType,
  UpgraderSkinInterface,
};
