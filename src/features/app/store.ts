import { create } from "zustand";

import type { AppStore } from "./types";

const useAppStore = create<AppStore>((set) => ({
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
  getServerTime: () => 0,
  setMe: (user) => set({ me: user }),
  setUserSettings: () => Promise.resolve(),
  enableTwoFactor: () => Promise.resolve(undefined),
  verifyTwoFactor: () => Promise.resolve(false),
  logout: () => {},
  useAffiliate: () => Promise.resolve({ success: false, data: false }),
  playSound: () => {},
  setVolume: () => {},
  selfBan: () => Promise.resolve(),
  setTabsState: (tab) =>
    set((state) => ({ tabsState: { ...state.tabsState, [tab]: state } })),
}));

export { useAppStore };
