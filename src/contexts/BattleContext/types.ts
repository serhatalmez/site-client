import {
  ICase,
  ICaseBattle,
  ICreateBattleCase,
} from "@/features/battles/types";
import { Dispatch, SetStateAction } from "react";

import { EBattleMode, EBattlePlayerMode } from "@/features/battles/constants";

interface IBattleContextProps {
  selectedCases: ICase[];
  setSelectedCases: Dispatch<SetStateAction<ICase[]>>;
  getCases: () => Promise<ICase[]>;
  createBattle: (
    selectedCases: ICreateBattleCase[],
    playerMode: EBattlePlayerMode,
    mode: EBattleMode
  ) => Promise<void>;
  getActiveBattles: () => Promise<ICaseBattle[]>;
}

export type { IBattleContextProps };
