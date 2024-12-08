import type { Dispatch, SetStateAction } from "react";

import type {
  EBattleMode,
  EBattlePlayerMode,
} from "@/features/battles/constants";
import type {
  ICase,
  ICaseBattle,
  ICaseSkin,
  ICreateBattleCase,
} from "@/features/battles/types";
import type { APIResponse } from "@/types/api";

interface IBattleContextProps {
  selectedCases: ICase[];
  setSelectedCases: Dispatch<SetStateAction<ICase[]>>;
  getCases: () => Promise<ICase[]>;
  createBattle: (
    selectedCases: ICreateBattleCase[],
    playerMode: EBattlePlayerMode,
    mode: EBattleMode,
    goldenSpin: boolean,
    isPrivate: boolean,
  ) => Promise<{
    id: string;
  }>;
  getActiveBattles: () => Promise<ICaseBattle[]>;
  getBattle: (id: string) => Promise<ICaseBattle | null>;
  joinBattle: (id: string, seat: number) => Promise<void>;
  callBots: (id: string, seat: number) => Promise<void>;
  selectedVersus: EBattlePlayerMode;
  setSelectedVersus: Dispatch<SetStateAction<EBattlePlayerMode>>;
  selectedMode: EBattleMode;
  setSelectedMode: Dispatch<SetStateAction<EBattleMode>>;
  isPrivate: boolean;
  setIsPrivate: Dispatch<SetStateAction<boolean>>;
  allCases: ICase[];
  openSoloCase: (
    id: number,
    amount: number,
  ) => Promise<APIResponse<ICaseSkin[]>>;
  openDemoCase: (
    id: number,
    amount: number,
  ) => Promise<APIResponse<ICaseSkin[]>>;
}

export type { IBattleContextProps };
