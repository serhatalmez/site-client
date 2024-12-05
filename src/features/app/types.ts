import type { ClosableTabs } from "@/contexts/AppContext/types";

import type { SOUND_KEYS } from "../sound/type";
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
  setVolume: (volume: number) => void;
  playSound: (sound: keyof typeof SOUND_KEYS) => void;
}

export type { AppStore };
