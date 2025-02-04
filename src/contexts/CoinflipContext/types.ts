import type { Dispatch, SetStateAction } from "react";

import type {
  ECoinflipMode,
  ECoinflipSide,
} from "@/features/coinflip/constants";
import type {
  ICoinflip,
  ICreateCoinflip,
  IJoinCoinflip,
} from "@/features/coinflip/types";

interface ICoinflipContextProps {
  createCoinflip: (coinflipData: ICreateCoinflip) => Promise<{
    id: string;
  }>;
  getActiveCoinflips: () => Promise<ICoinflip[]>;
  getCoinflip: (id: string) => Promise<ICoinflip | null>;
  joinCoinflip: (coinflipData: IJoinCoinflip) => Promise<void>;
  callBot: (id: string) => Promise<void>;
  placeBet: () => Promise<boolean>;
  mode: ECoinflipMode;
  setMode: Dispatch<SetStateAction<ECoinflipMode>>;
  side: ECoinflipSide;
  setSide: Dispatch<SetStateAction<ECoinflipSide>>;
  gamesAmount: number;
  setGamesAmount: Dispatch<SetStateAction<number>>;
  isPrivate: boolean;
  setIsPrivate: Dispatch<SetStateAction<boolean>>;
  setActiveCoinflips: Dispatch<SetStateAction<ICoinflip[]>>;
  amount: number;
  setAmount: Dispatch<SetStateAction<number>>;
  activeCoinflips: ICoinflip[];
}

export type { ICoinflipContextProps };
