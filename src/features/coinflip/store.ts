import { create } from "zustand";
import { ECoinflipMode, ECoinflipSide } from "./constants";
import { ICoinflip } from "./types";

interface ICoinflipStore {
  activeCoinflips: ICoinflip[];
}

const useCoinflipStore = create<ICoinflipStore>((set) => ({
  activeCoinflips: [],
}));

export { useCoinflipStore };
