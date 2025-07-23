import { create } from "zustand";

import { EBattleMode, EBattlePlayerMode } from "./constants";
import type { BattlesStore } from "./types";

const useBattlesStore = create<BattlesStore>(() => ({
  selectedCases: [],
  selectedVersus: EBattlePlayerMode.ONE_V_ONE,
  selectedMode: EBattleMode.NORMAL,
  previousMode: EBattleMode.NORMAL,
  isPrivate: false,
  isGoldenSpin: true,
  isFastSpin: false,
  isCrazy: false,
  isDiscounted: false,
  isFunded: false,
  discountPercentage: undefined,
  fundedPercentage: undefined,
}));

export { useBattlesStore };
