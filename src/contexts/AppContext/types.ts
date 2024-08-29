import { ISetSettings, IUser } from "@/features/user/types";

interface IAppContextProps {
  me: IUser | null;
  showSidebar: boolean;
  openedModals: Record<string, boolean>;
  isSiteLoading: boolean;
  sumsubToken: string | null;
  affiliateCode: string | null;
  setAffiliateCode: (code: string) => void;
  setShowSidebar: (show: boolean) => void;
  setMe: (user: IUser | null) => void;
  setUserSettings: (settings: ISetSettings) => Promise<void>;
  logout: () => void;
  setAccessToken: (accessToken: string) => void;
  toggleModal: (name: string, action?: "open" | "close", data?: any) => void;
  modalData: any;
  setModalData: (data: any) => void;
  useAffiliate: (code: string) => Promise<void>;
}

interface INewBalance {
  balance: number;
}

export type { IAppContextProps, INewBalance };
