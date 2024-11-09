import { EModalType } from "@/contexts/ModalContext/constants";
import { IWalletMethods } from "../WalletContext/types";
import { ICase } from "@/features/battles/types";
import { IMinUser } from "@/features/user/types";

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
      qrCode: string;
    } | null;
  };
  [EModalType.CASE_INSPECTOR]: {
    crate: ICase;
    previous: "CREATE" | "BATTLE" | null;
  };
  [EModalType.OPEN_REWARD_CASE]: {
    response: {
      data: any | null;
    };

    rank: any | null;
  };
  [EModalType.SHARE_BATTLE]: {
    battleId: string | null;
  };
  [EModalType.INFO_BATTLE]: {
    battleId: string;
    createdAt: string;
    serverSeed: string;
    publicSeed: string | null;
    eosBlockId: number | null;
  };
  [EModalType.BLOCK_USER]: {
    user?: IMinUser;
  };
  [EModalType.TIP_USER]: {
    user?: IMinUser;
  };
  [EModalType.MANUAL_WITHDRAW]: {
    title: string;
    type: "REQUESTED" | "CONFIRMED" | "REJECTED";
    amount?: number;
  };
  [EModalType.INFO]: {
    title: string;
    message: string;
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
