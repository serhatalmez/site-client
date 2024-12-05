import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { AppStore } from "./types";
const useAppStore = create<AppStore, [["zustand/persist", unknown]]>(
  persist(
    (set, get) => ({
      me: null,
      isSiteLoading: true,
      volume: 0.5,
      fontFamily: "Roboto",
      isStaff: false,
      isMobile: false,
      isOwner: false,
      tabsState: {
        chat: true,
        sidebar: true,
        plinkoHistory: true,
      },
      serverTime: {
        serverTime: 0,
        lastServerTimeRequest: 0,
      },
      setServerTime: (time) => set({ serverTime: time }),
      getServerTime: (): number => {
        return (get().serverTime.serverTime +
          (Date.now() - get().serverTime.lastServerTimeRequest)) as number;
      },
      setMe: (user) => set({ me: user }),
      enableTwoFactor: () => Promise.resolve(undefined),
      verifyTwoFactor: () => Promise.resolve(false),
      logout: () => {},
      useAffiliate: () => Promise.resolve({ success: false, data: false }),
      playSound: () => {},
      setVolume: (volume) => set({ volume }),
      selfBan: () => Promise.resolve(),
      setIsSiteLoading: (isLoading: boolean) =>
        set({ isSiteLoading: isLoading }),
      setTabsState: (tab, tabsState) =>
        set({ tabsState: { ...get().tabsState, [tab]: tabsState } }),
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

export { useAppStore };
