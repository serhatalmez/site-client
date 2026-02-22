import { create } from "zustand";

import { BattleMode, BattlePlayerMode } from "./constants";
import type { BattlesStore } from "./types";

const useBattlesStore = create<BattlesStore>(() => ({
  selectedCases: [],
  selectedVersus: BattlePlayerMode.ONE_V_ONE,
  selectedMode: BattleMode.NORMAL,
  previousMode: BattleMode.NORMAL,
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
