/* eslint-disable @typescript-eslint/no-explicit-any */
import type { EModalType } from "@/contexts/ModalContext/constants";
import type { ICase, ICaseSkin } from "@/features/battles/types";
import type { IMinUser } from "@/features/user/types";

import type { IWalletMethods } from "../WalletContext/types";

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
    _case: ICase;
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
  [EModalType.INSPECT_REWARD_CASE]: {
    response: {
      data: {
        items: ICaseSkin[];
        rakeCase?: {
          price: number;
        };
      } | null;
    };
    rank: string | null;
  };
  [EModalType.EVENT]?: EventData;
  [EModalType.VAULT]: {
    amount: string;
  };
  [EModalType.ROULETTE_INFO]: {
    data: null;
  };
  [EModalType.CRASH_INFO]: {
    data: null;
  };
  [EModalType.CASE_BATTLES_INFO]: {
    data: null;
  };
  [EModalType.COINFLIP_INFO]: {
    data: null;
  };
  [EModalType.PLINKO_INFO]: {
    data: null;
  };
  [EModalType.CHAT_RULES_INFO]: {
    data: null;
  };
  [EModalType.TIP]: {
    data: null;
  };
  [EModalType.LEADERBOARD_RULES]: {
    data: null;
  };
  [EModalType.RAFFLE_RULES]: {
    data: null;
  };
  [EModalType.KYC_INFO]: {
    data: null;
  };
  [EModalType.VISITOR]: {
    data: null;
  };
  [EModalType.XP_BREAKDOWN]: {
    data: null;
  };
}

interface EventData {
  title: string;
  description: string;
  endDate: string;
  link: string;
  items: { [key: string]: string };
}

interface IModalContextProps {
  openedModals: Record<EModalType, boolean>;
  toggleModal: (
    name: EModalType,
    action?: "open" | "close",
    data?: any,
  ) => void;
  data: IModalData;
}

export type { EventData, IModalContextProps, IModalData };
