import { Montserrat } from "next/font/google";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { affiliateUse } from "@/features/affiliates/domain";
import { enableTwoFactor, verifyTwoFactor } from "@/features/auth/domain";
import { selfBan } from "@/features/user/domain";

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
      emailData: null,
      isSiteLoading: true,
      fontFamily: montserrat.style.fontFamily,
      isTwoFactorEnabled: false,
      serverInfo: null,
      sidebarStates: {
        chat: true,
        main: true,
      },
      houseEdge: {
        ROULETTE: 0.0,
        CASES: 0.0,
        CASE_BATTLES: 0.0,
        MINES: 0.0,
        UPGRADER: 0.0,
        PLINKO: 0.0,
        MATCH_BETTING: 0.0,
      },
      tabsState: {
        plinkoHistory: false,
      },
      onlines: {
        chat: 0,
      },
      time_offset: 0,
      region: "",
      debug: false,
      supportOpen: false,
      setOnlines: ({ chat }: AppStore["onlines"]) => {
        set({ onlines: { chat } });
      },
      enableTwoFactor: async () => {
        const response = await enableTwoFactor();
        return response.data;
      },
      verifyTwoFactor: async (code: string) => {
        const response = await verifyTwoFactor(code);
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
    }),
    {
      name: "app-store",
      storage: createJSONStorage(() => localStorage), // Changed to localStorage for consistency
      partialize: (state) => ({
        tabsState: state.tabsState,
        isTwoFactorEnabled: state.isTwoFactorEnabled,
      }),
    },
  ),
);

export { useAppStore };
