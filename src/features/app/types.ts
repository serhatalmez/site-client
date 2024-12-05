import type { ClosableTabs } from "@/contexts/AppContext/types";

import type { IUser } from "../user/types";

interface ServerTime {
  serverTime: number;
  lastServerTimeRequest: number;
}

interface AppStore {
  me: IUser | null;
  isSiteLoading: boolean;
  volume: number;
  fontFamily: string;
  isMobile: boolean;
  tabsState: Record<ClosableTabs, boolean>;
  serverTime: ServerTime;
  getServerTime: () => number;
  setTabsState: (tab: ClosableTabs, state: boolean) => void;
}

export type { AppStore };
