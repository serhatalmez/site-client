import type { APIResponse } from "@/types/api";
import type { LevelInfo } from "@/types/level";

import type { CheckEmailInterface, IEnableTwoFactor } from "../auth/types";
import type { GameType, IServerInfo } from "../site/types";
import type { FullUser } from "../user/types";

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

interface AppStore {
  me: FullUser | null;
  emailData: CheckEmailInterface | null;
  isSiteLoading: boolean;
  fontFamily: string;
  tabsState: Record<ClosableTabs, boolean>;
  time_offset: number;
  sidebarStates: Record<"chat" | "main", boolean>;
  onlines: {
    chat: number;
  };
  region: string;
  debug: boolean;
  houseEdge: Record<GameType, number>;
  isTwoFactorEnabled: boolean;
  enableTwoFactor: () => Promise<IEnableTwoFactor | null>;
  verifyTwoFactor: (code: string) => Promise<boolean>;
  useAffiliate: (code: string) => Promise<APIResponse<boolean>>;
  selfBan: (duration: number) => Promise<APIResponse<boolean>>;
  serverInfo: IServerInfo | null;
  setOnlines: (onlines: AppStore["onlines"]) => void;
  setServerInfo: (serverInfo: IServerInfo) => void;
  supportOpen: boolean;
}

export type { AppStore, INewBalance, INewXp };
