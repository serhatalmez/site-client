import type {
  IEnableTwoFactor,
  ISetSettings,
  IUser,
} from "@/features/user/types";
import type { LevelInfo } from "@/types/level";

import type { Sounds } from "./constants";
type ClosableTabs = "chat" | "sidebar" | "plinkoHistory";

interface IAppContextProps {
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

interface INewBalance {
  balance: number;
  isWin: boolean;
}

interface INewXp {
  xp: number;
  currentLevel: LevelInfo;
  nextLevel: LevelInfo;
  levelProgress: number;
}

export type { ClosableTabs, IAppContextProps, INewBalance, INewXp };
