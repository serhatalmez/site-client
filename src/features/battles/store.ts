import { create } from "zustand";

import { EBattleMode, EBattlePlayerMode } from "./constants";
import type { BattlesStore } from "./types";

const useBattlesStore = create<BattlesStore>(() => ({
  selectedCases: [],
  selectedVersus: EBattlePlayerMode.ONE_V_ONE,
  selectedMode: EBattleMode.NORMAL,
  isPrivate: false,
  isGoldenSpin: true,
  isFunded: false,
}));

export { useBattlesStore };
