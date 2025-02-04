import { create } from "zustand";

import { EPlinkoMode } from "./constants";
import { placeBet as placePlinkoBet } from "./domain";
import type {
  IBetResponse,
  IRoundResponse,
  IUserLastRoundsResponse,
  RowCount,
} from "./types";

interface IPlankoStore {
  bet: IBetResponse | null;
  socialBalls: boolean;
  history: IRoundResponse[];
  userHistory: IUserLastRoundsResponse | undefined;
  betAmount: number;
  mode: EPlinkoMode;
  rows: RowCount;
  socialBallRound: IRoundResponse | null;
  placeBet: () => Promise<IBetResponse>;
  updateUserHistory: (multiplier: number) => void;
  updateHistory: (plinkoRound: IRoundResponse) => void;
}

const usePlinkoStore = create<IPlankoStore>((set, get) => ({
  bet: null,
  socialBalls: true,
  history: [],
  userHistory: undefined,
  betAmount: 0,
  mode: EPlinkoMode.EASY,
  rows: 16,
  socialBallRound: null,
  placeBet: async () => {
    const response = await placePlinkoBet(
      get().betAmount,
      get().rows,
      get().mode,
    );

    if (response.success) {
      set({ bet: response.data });
      return response.data;
    }

    return {} as IBetResponse;
  },
  updateUserHistory: (multiplier: number) => {
    set((state) => {
      const newHistory = [...(state.userHistory || [])];

      if (newHistory.length + 1 > 10) {
        newHistory.pop();
      }

      newHistory.unshift({ multiplier });

      return { userHistory: newHistory };
    });
  },
  updateHistory: (plinkoRound: IRoundResponse) => {
    set((state) => {
      const newHistory = [...state.history];

      if (newHistory.length + 1 > 9) {
        newHistory.pop();
      }

      newHistory.unshift(plinkoRound);

      return { history: newHistory };
    });
  },
}));

export { usePlinkoStore };
