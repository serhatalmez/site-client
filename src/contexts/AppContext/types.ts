import { IEnableTwoFactor, ISetSettings, IUser } from "@/features/user/types";
import { Sounds } from "./constants";

interface IAppContextProps {
  me: IUser | null;
  showSidebar: boolean;
  isSiteLoading: boolean;
  volume: number;
  fontFamily: string;
  isMobile: boolean;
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

export type { IAppContextProps, INewBalance };
