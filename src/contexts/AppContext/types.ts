import { ISetSettings, IUser } from "@/features/user/types";
import { Sounds } from "./constants";

interface IAppContextProps {
  me: IUser | null;
  showSidebar: boolean;
  isSiteLoading: boolean;
  volume: number;
  fontFamily: string;
  setShowSidebar: (show: boolean) => void;
  setMe: (user: IUser | null) => void;
  setUserSettings: (settings: ISetSettings) => Promise<void>;
  logout: () => void;
  setAccessToken: (accessToken: string) => void;
  useAffiliate: (code: string) => Promise<void>;
  playSound: (sound: keyof typeof Sounds) => void;
  setVolume: (volume: number) => void;
}

interface INewBalance {
  balance: number;
  isWin: boolean;
}

export type { IAppContextProps, INewBalance };
