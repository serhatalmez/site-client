import { ISetSettings, IUser } from "@/features/user/types";

interface IAppContextProps {
  me: IUser | null;
  showSidebar: boolean;
  isSiteLoading: boolean;
  setShowSidebar: (show: boolean) => void;
  setMe: (user: IUser | null) => void;
  setUserSettings: (settings: ISetSettings) => Promise<void>;
  logout: () => void;
  setAccessToken: (accessToken: string) => void;
  useAffiliate: (code: string) => Promise<void>;
}

interface INewBalance {
  balance: number;
}

export type { IAppContextProps, INewBalance };
