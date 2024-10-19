import { EModalType } from "@/contexts/ModalContext/constants";
import { IWalletMethods } from "../WalletContext/types";

interface IModalData {
  [EModalType.REDEEM_AFFILIATE]: {
    code: string;
  };
  [EModalType.KYC]: {
    token: string;
  };
  [EModalType.CASHIER]: {
    type: "DEPOSIT" | "WITHDRAW";
  };
  [EModalType.CRYPTO]: {
    type: "DEPOSIT" | "WITHDRAW";
    method: IWalletMethods | null;
    cryptoAddress?: {
      address: string;
      qr_code: string;
    } | null;
  };
}

interface IModalContextProps {
  openedModals: Record<EModalType, boolean>;
  toggleModal: (
    name: EModalType,
    action?: "open" | "close",
    data?: any
  ) => void;
  data: IModalData;
}

export type { IModalContextProps, IModalData };
