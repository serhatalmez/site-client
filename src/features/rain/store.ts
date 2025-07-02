import { create } from "zustand";

import type { IRainStore } from "./types";

const useRainStore = create<IRainStore>((set) => ({
  rain: {
    updatedPrize: 0,
    updatedTimer: "",
    serverSeed: "",
    entries: [],
  },
  setRain: (rain) => set({ rain }),
}));

export { useRainStore };
