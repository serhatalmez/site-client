import type { APIResponse } from "@/types/api";
import type { LevelInfo } from "@/types/level";

import type { GameType, IServerInfo } from "../site/types";
import type { IEnableTwoFactor, IUser } from "../user/types";

type ClosableTabs = "plinkoHistory";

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
  fontFamily: string;
  tabsState: Record<ClosableTabs, boolean>;
  serverTime: ServerTime;
  onlines: {
    chat: number;
  };
  houseEdge: Record<GameType, number>;
  getServerTime: () => number;
  isTwoFactorEnabled: boolean;
  askedForUsernameChange: boolean;
  enableTwoFactor: () => Promise<IEnableTwoFactor | null>;
  verifyTwoFactor: (code: string) => Promise<boolean>;
  useAffiliate: (code: string) => Promise<APIResponse<boolean>>;
  selfBan: (duration: number) => Promise<APIResponse<boolean>>;
  serverInfo: IServerInfo | null;
  setOnlines: (onlines: AppStore["onlines"]) => void;
  setServerInfo: (serverInfo: IServerInfo) => void;
  setAskedForUsernameChange: (asked: boolean) => void;
  resetUsernameChangeFlag: () => void;
}

export type { AppStore, INewBalance, INewXp, ServerTime };
