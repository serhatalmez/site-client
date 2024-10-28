import { IEnableTwoFactor, ISetSettings, IUser } from "@/features/user/types";
import { Sounds } from "./constants";
import { LevelInfo } from "@/types/Level";

interface IAppContextProps {
  me: IUser | null;
  showSidebar: boolean;
  isSiteLoading: boolean;
  volume: number;
  fontFamily: string;
  isStaff: boolean;
  isMobile: boolean;
  isOwner: boolean;
  getServerTime: () => Promise<number>;
  setShowSidebar: (show: boolean) => void;
  setMe: (user: IUser | null) => void;
  setUserSettings: (settings: ISetSettings) => Promise<void>;
  enableTwoFactor: () => Promise<IEnableTwoFactor | undefined>;
  verifyTwoFactor: (otp: string) => Promise<boolean>;
  logout: () => void;
  useAffiliate: (code: string) => Promise<void>;
  playSound: (sound: keyof typeof Sounds) => void;
  setVolume: (volume: number) => void;
  selfBan: (duration: number) => Promise<void>;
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

export type { IAppContextProps, INewBalance, INewXp };
