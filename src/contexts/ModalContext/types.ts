import { EModalType } from "@/contexts/ModalContext/constants";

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
    provider: string;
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
