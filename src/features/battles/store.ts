import { create } from "zustand";

import { EBattleMode, EBattlePlayerMode } from "./constants";
import type { BattlesStore } from "./types";

const useBattlesStore = create<BattlesStore>((set) => ({
  selectedCases: [],
  selectedVersus: EBattlePlayerMode.ONE_V_ONE,
  selectedMode: EBattleMode.NORMAL,
  previousMode: EBattleMode.NORMAL,
  isPrivate: false,
  isGoldenSpin: true,
  isFastSpin: false,
  isCrazy: false,
  isFunded: false,
  currentRound: 0,
  setCurrentRound: (round: number) => set({ currentRound: round }),
}));

export { useBattlesStore };
