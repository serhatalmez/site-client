import type { Dispatch, SetStateAction } from "react";

import type {
  EBattleMode,
  EBattlePlayerMode,
} from "@/features/battles/constants";
import type {
  ICase,
  ICaseBattle,
  ICreateBattleCase,
} from "@/features/battles/types";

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
  callBots: (id: string) => Promise<void>;
  selectedVersus: EBattlePlayerMode;
  setSelectedVersus: Dispatch<SetStateAction<EBattlePlayerMode>>;
  selectedMode: EBattleMode;
  setSelectedMode: Dispatch<SetStateAction<EBattleMode>>;
  isPrivate: boolean;
  setIsPrivate: Dispatch<SetStateAction<boolean>>;
  allCases: ICase[];
}

export type { IBattleContextProps };
