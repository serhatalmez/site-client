import { create } from "zustand";

import { ERouletteStates } from "@/contexts/RouletteContext/types";

import type { RouletteStore } from "./types";

const useRouletteStore = create<RouletteStore>((set) => ({
  round: {
    id: 0,
    result: null,
    wobble: 0,
    bets: {
      BLACK: {},
      GOLD: {},
      RED: {},
      BAIT: {},
    },
    state: ERouletteStates.PREPARATION,
  },
  startingAt: 0,
  history: [],
  counts: {
    BLACK: 0,
    GOLD: 0,
    RED: 0,
    BAIT: 0,
  },
  betAmount: 0,
  muted: false,
  setBetAmount: (amount) => set({ betAmount: amount }),
  placeBet: (color) => {
    set((state) => {
      const newCounts = { ...state.counts };
      newCounts[color] += state.betAmount;
      return { counts: newCounts };
    });
  },
  setHistory: (history) => set({ history }),
  setMuted: (muted) => set({ muted }),
  setCounts: (counts) => set({ counts }),
  setRound: (round) => set({ round }),
  setStartingAt: (startingAt) => set({ startingAt }),
}));

export { useRouletteStore };
