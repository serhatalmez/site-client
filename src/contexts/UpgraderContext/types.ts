import { IRollType, IUpgraderRoundResponse } from "@/features/upgrader/types";
import { Dispatch, SetStateAction } from "react";

enum EUpgraderStates {
  PREPARATION = "PREPARATION",
  ROLLING = "ROLLING",
  FINISHED = "FINISHED",
}

interface ISelectedSkin {
  name: string;
  price: number;
}

interface IUpgraderRound {
  id: number;
  result: boolean;
  chance: number;
  multiplier: number;
  targetPrice: number;
  rolled: number;
  rollType: IRollType;
  fastAnimation: boolean;
  skins: ISelectedSkin[];
  state: EUpgraderStates;
}

interface IUpgraderContextProps {
  round: IUpgraderRound;
  setRound: Dispatch<SetStateAction<IUpgraderRound>>;
  history: IUpgraderRoundResponse[];
  betAmount: number;
  setBetAmount: (amount: number) => void;
  placeBet: () => void;
}

export { EUpgraderStates };

export type { ISelectedSkin, IUpgraderContextProps, IUpgraderRound };
