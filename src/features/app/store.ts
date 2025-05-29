import { Montserrat } from "next/font/google";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import {
  affiliateUse,
  enableTwoFactor as enable2FA,
  selfBan,
  verifyTwoFactor as verify2FA,
} from "@/features/user/domain";
import { isBrowser } from "@/utils/is-browser";

import type { AppStore } from "./types";

const montserrat = Montserrat({
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-family",
  subsets: ["latin-ext"],
});

const useAppStore = create<AppStore, [["zustand/persist", unknown]]>(
  persist(
    (set, get) => ({
      me: null,
      isSiteLoading: true,
      fontFamily: montserrat.style.fontFamily,
      isTwoFactorEnabled: false,
      serverInfo: null,
      houseEdge: {
        ROULETTE: 0.0,
        CASES: 0.0,
        CASE_BATTLES: 0.0,
        PLINKO: 0.0,
      },
      tabsState: {
        plinkoHistory: false,
      },
      onlines: {
        chat: 0,
      },
      serverTime: {
        serverTime: 0,
        lastServerTimeRequest: 0,
      },
      askedForUsernameChange: false,
      getServerTime: (): number => {
        return (get().serverTime.serverTime +
          (Date.now() - get().serverTime.lastServerTimeRequest)) as number;
      },
      setOnlines: ({ chat }: AppStore["onlines"]) => {
        set({ onlines: { chat } });
      },
      enableTwoFactor: async () => {
        const response = await enable2FA();
        return response.data;
      },
      verifyTwoFactor: async (code: string) => {
        const response = await verify2FA(code);
        if (response.success) {
          set({ isTwoFactorEnabled: true });
        }
        return response.success;
      },
      useAffiliate: async (code: string) => {
        const response = await affiliateUse(code);
        return response;
      },
      selfBan: async (duration: number) => {
        const response = await selfBan(duration);
        return response.data;
      },
      setServerInfo(serverInfo) {
        set({ serverInfo });
      },
      setAskedForUsernameChange: (asked: boolean) => {
        set({ askedForUsernameChange: asked });
        if (isBrowser()) {
          localStorage.setItem("askedForUsernameChange", asked.toString());
        }
      },
      resetUsernameChangeFlag: () => {
        set({ askedForUsernameChange: false });
        if (isBrowser()) {
          localStorage.removeItem("askedForUsernameChange");
        }
      },
    }),
    {
      name: "app-store",
      storage: createJSONStorage(() => localStorage), // Changed to localStorage for consistency
      partialize: (state) => ({
        tabsState: state.tabsState,
        isTwoFactorEnabled: state.isTwoFactorEnabled,
        askedForUsernameChange: state.askedForUsernameChange,
      }),
    },
  ),
);

export { useAppStore };
