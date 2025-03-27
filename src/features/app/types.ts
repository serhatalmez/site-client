import type { APIResponse } from "@/types/api";
import type { LevelInfo } from "@/types/level";

import type { GameType, IServerInfo } from "../site/types";
import type { SOUND_KEYS } from "../sound/type";
import type { IEnableTwoFactor, IUser } from "../user/types";

type ClosableTabs = "chat" | "sidebar" | "plinkoHistory";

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

interface ServerTime {
  serverTime: number;
  lastServerTimeRequest: number;
}

interface AppStore {
  me: IUser | null;
  isSiteLoading: boolean;
  volume: number;
  fontFamily: string;
  isTablet: boolean;
  isMobile: boolean;
  tabsState: Record<ClosableTabs, boolean>;
  serverTime: ServerTime;
  onlines: {
    chat: number;
  };
  houseEdge: Record<GameType, number>;
  getServerTime: () => number;
  setTabsState: (tab: ClosableTabs, state: boolean) => void;
  setVolume: (volume: number) => void;
  playSound: (sound: keyof typeof SOUND_KEYS) => void;
  isTwoFactorEnabled: boolean;
  enableTwoFactor: () => Promise<IEnableTwoFactor | null>;
  verifyTwoFactor: (code: string) => Promise<boolean>;
  useAffiliate: (code: string) => Promise<APIResponse<boolean>>;
  selfBan: (duration: number) => Promise<APIResponse<boolean>>;
  serverInfo: IServerInfo | null;
  setOnlines: (onlines: AppStore["onlines"]) => void;
  setServerInfo: (serverInfo: IServerInfo) => void;
}

export type { AppStore, INewBalance, INewXp, ServerTime };
