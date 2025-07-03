type UpgraderType = "selected" | "success" | "fail" | "empty";
type RollType = "UNDER" | "OVER";

interface UpgraderResultComponentProps {
  type: UpgraderType;
  skinValue?: number;
  selectedSkin?: string;
}

interface UpgraderInputProps {
  // bet related props
  amount: number;
  setAmount: (amount: number) => void;
  maxBet: number;
  disabled?: boolean;

  // multiplier related props
  multiplier: number;
  setMultiplier: (value: number) => void;

  // roll related props
  rollType: RollType;
  setRollType: (type: RollType) => void;
  odds?: number;

  // skin related props
  skinValue?: number | null;

  // function to handle play action
  handlePlay?: () => void;
}

export type {
  RollType,
  UpgraderInputProps,
  UpgraderResultComponentProps,
  UpgraderType,
};
