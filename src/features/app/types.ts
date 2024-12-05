import type { Sounds } from "@/contexts/AppContext/constants";
import type { ClosableTabs } from "@/contexts/AppContext/types";

import type { IEnableTwoFactor, IUser } from "../user/types";

interface ServerTime {
  serverTime: number;
  lastServerTimeRequest: number;
}

interface AppStore {
  me: IUser | null;
  isSiteLoading: boolean;
  volume: number;
  fontFamily: string;
  isStaff: boolean;
  isMobile: boolean;
  isOwner: boolean;
  tabsState: Record<ClosableTabs, boolean>;
  serverTime: ServerTime;
  getServerTime: () => number;
  setServerTime: (time: ServerTime) => void;
  setMe: (user: IUser | null) => void;
  enableTwoFactor: () => Promise<IEnableTwoFactor | undefined>;
  verifyTwoFactor: (otp: string) => Promise<boolean>;
  logout: () => void;
  useAffiliate: (code: string) => Promise<{ success: boolean; data: boolean }>;
  playSound: (sound: keyof typeof Sounds) => void;
  setVolume: (volume: number) => void;
  selfBan: (duration: number) => Promise<void>;
  setIsSiteLoading: (isLoading: boolean) => void;
  setTabsState: (tab: ClosableTabs, state: boolean) => void;
}

export type { AppStore };
