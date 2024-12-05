import type { Sounds } from "@/contexts/AppContext/constants";
import type { ClosableTabs } from "@/contexts/AppContext/types";

import type { IEnableTwoFactor, ISetSettings, IUser } from "../user/types";

interface AppStore {
  me: IUser | null;
  isSiteLoading: boolean;
  volume: number;
  fontFamily: string;
  isStaff: boolean;
  isMobile: boolean;
  isOwner: boolean;
  tabsState: Record<ClosableTabs, boolean>;
  getServerTime: () => number;
  setMe: (user: IUser | null) => void;
  setUserSettings: (settings: ISetSettings) => Promise<void>;
  enableTwoFactor: () => Promise<IEnableTwoFactor | undefined>;
  verifyTwoFactor: (otp: string) => Promise<boolean>;
  logout: () => void;
  useAffiliate: (code: string) => Promise<{ success: boolean; data: boolean }>;
  playSound: (sound: keyof typeof Sounds) => void;
  setVolume: (volume: number) => void;
  selfBan: (duration: number) => Promise<void>;
  setTabsState: (tab: ClosableTabs, state: boolean) => void;
}

export type { AppStore };
