import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { soundManager } from "../sound/sound-manager";
import type { AppStore } from "./types";

const useAppStore = create<AppStore, [["zustand/persist", unknown]]>(
  persist(
    (set, get) => ({
      me: null,
      isSiteLoading: true,
      volume: 0.5,
      fontFamily: "",
      isMobile: false,
      tabsState: {
        chat: true,
        sidebar: true,
        plinkoHistory: true,
      },
      serverTime: {
        serverTime: 0,
        lastServerTimeRequest: 0,
      },
      getServerTime: (): number => {
        return (get().serverTime.serverTime +
          (Date.now() - get().serverTime.lastServerTimeRequest)) as number;
      },
      setTabsState: (tab, tabsState) =>
        set({ tabsState: { ...get().tabsState, [tab]: tabsState } }),
      setVolume: (volume: number) => {
        soundManager.setGlobalVolume(volume);
        set({ volume });
      },
      playSound: (sound) => {
        soundManager.play(sound);
      },
    }),
    {
      name: "app-store",
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        volume: state.volume,
        tabsState: state.tabsState,
      }),
    },
  ),
);

soundManager.setGlobalVolume(useAppStore.getState().volume);

export { useAppStore };
