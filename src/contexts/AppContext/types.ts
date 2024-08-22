import { IUser } from "@/features/user/types";

interface IAppContextProps {
  me: IUser | null;
  showSidebar: boolean;
  setShowSidebar: (show: boolean) => void;
  setMe: (user: IUser | null) => void;
  logout: () => void;
  setAccessToken: (accessToken: string) => void;
}

interface INewBalance {
  balance: number;
}

export type { IAppContextProps, INewBalance };
