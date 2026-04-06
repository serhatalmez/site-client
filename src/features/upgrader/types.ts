type UpgraderResultType = "selected" | "success" | "fail" | "empty";

interface UpgraderInputProps {
  // bet related props
  amount: number;
  setAmount: (amount: number) => void;
  minBet: number;
  maxBet: number;
  disabled: boolean;
  // roll related props
  odds?: number;
  fastMode: boolean;
  setFastMode: (value: boolean) => void;
  // skin related props
  skinValue?: number | null;

  // function to handle play action
  handlePlay?: () => void;
  setOdds: (odds: number) => void;
  inputDisabled: boolean;
}

interface UpgraderBet {
  targetSkinId: number;
  minTicket: number;
  maxTicket: number;
  fastAnimation: boolean;
}

interface UpgraderGameInfo {
  rolling: boolean;
  finished: boolean;
  winningGame: boolean;
  fastAnimation: boolean;
  rolled: number | null;
}

interface UpgraderBetResponseInterface {
  id: number;
  won: boolean;
  multiplier: number;
  targetPrice: number;
  targetSkinId: number;
  minTicket: number;
  maxTicket: number;
  rolled: number;
  amount: number;
  transactionId: number;
}

interface UpgraderSkinInterface {
  id: number;
  name: string | null;
  imageUrl: string | null;
  price: number;
  color?: string;
}

export type {
  UpgraderBet,
  UpgraderBetResponseInterface,
  UpgraderGameInfo,
  UpgraderInputProps,
  UpgraderResultType,
  UpgraderSkinInterface,
};
