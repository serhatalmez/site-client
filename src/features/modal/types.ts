/* eslint-disable @typescript-eslint/no-explicit-any */
import type { ReactElement } from "react";

import type {
  CaseSkinInterface,
  CaseWithSkinsInterface,
} from "../battles/types";
import type { IUser } from "../user/types";

enum EModalType {
  "CHANGE_USERNAME_REMINDER" = "CHANGE_USERNAME_REMINDER",
  "CASE_SELECTOR" = "CASE_SELECTOR",
  "REDEEM_AFFILIATE" = "REDEEM_AFFILIATE",
  "PROFILE" = "PROFILE",
  "ENABLE_TWO_FACTOR" = "ENABLE_TWO_FACTOR",
  "VERIFY_TWO_FACTOR" = "VERIFY_TWO_FACTOR",
  "OPEN_REWARD_CASE" = "OPEN_REWARD_CASE",
  "TIP_USER" = "TIP_USER",
  "CASHIER" = "CASHIER",
  "SELFBAN" = "SELFBAN",
  "MOBILECART" = "MOBILECART",
  "CASE_INSPECTOR" = "CASE_INSPECTOR",
  "SHARE_BATTLE" = "SHARE_BATTLE",
  "INFO_BATTLE" = "INFO_BATTLE",
  "OPEN_RANK_CASE" = "OPEN_RANK_CASE",
  "MANUAL_WITHDRAW" = "MANUAL_WITHDRAW",
  "COINFLIP_CREATE" = "COINFLIP_CREATE",
  "INSPECT_REWARD_CASE" = "INSPECT_REWARD_CASE",
  "EVENT" = "EVENT",
  "VAULT" = "VAULT",
  "CASE_BATTLES_INFO" = "CASE_BATTLES_INFO",
  "ROULETTE_INFO" = "ROULETTE_INFO",
  "COINFLIP_INFO" = "COINFLIP_INFO",
  "PLINKO_INFO" = "PLINKO_INFO",
  "CHAT_RULES_INFO" = "CHAT_RULES_INFO",
  "LEADERBOARD_RULES" = "LEADERBOARD_RULES",
  "RAFFLE_RULES" = "RAFFLE_RULES",
  "XP_BREAKDOWN" = "XP_BREAKDOWN",
  "BIG_WIN" = "BIG_WIN",
  "OTHER_PROFILE" = "OTHER_PROFILE",
  "PROVABLY_FAIR" = "PROVABLY_FAIR",
  "CASE_INFO" = "CASE_INFO",
  "INFO_MODAL" = "INFO_MODAL",
  "RULES_MODAL" = "RULES_MODAL",
  "RAIN_TIP" = "RAIN_TIP",
  "SSO_MODAL" = "SSO_MODAL",
  "PAST_RAFFLE_WINNERS" = "PAST_RAFFLE_WINNERS",
  "PASSWORD_RESET" = "PASSWORD_RESET",
  "CSGOLD_LINK" = "CSGOLD_LINK",
}

type IModalData = {
  [key in EModalType]: any;
} & {
  [EModalType.REDEEM_AFFILIATE]: {
    code: string;
  };
  [EModalType.CASHIER]: {
    type: "DEPOSIT" | "WITHDRAW";
  };
  [EModalType.CASE_INSPECTOR]: {
    _case: CaseWithSkinsInterface;
    previous: "CREATE" | "BATTLE" | null;
  };
  [EModalType.OPEN_REWARD_CASE]: {
    response: {
      data: {
        rakeCase: object;
        isDecaying: boolean;
        timer: number;
        userPrizePool: object;
      };
    };
    rank: null;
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
  [EModalType.MANUAL_WITHDRAW]: {
    title: string;
    type: "REQUESTED" | "CONFIRMED" | "REJECTED";
    amount?: number;
  };
  [EModalType.INSPECT_REWARD_CASE]: {
    response: {
      data: {
        items: CaseSkinInterface[];
        rakeCase?: {
          price: number;
        };
      } | null;
    };
    rank: string | null;
    inspecting: boolean;
  };
  [EModalType.EVENT]?: EventData;
  [EModalType.OTHER_PROFILE]: {
    userId: string;
    userData?: IUser;
  };
  [EModalType.TIP_USER]: {
    userIdentifier: string;
  };
  [EModalType.PROVABLY_FAIR]: {
    data: ProvablyFairData;
  };
  [EModalType.INFO_MODAL]: {
    type: string;
    data?: ProvablyFairData;
  };
  [EModalType.RULES_MODAL]: {
    type: string;
  };
};

interface EventData {
  title: string;
  description: string;
  endDate: string;
  link: string;
  items: { [key: string]: string };
  color: string;
  icon: string;
  textIcon: ReactElement;
  route: string;
}

interface ProvablyFairData {
  gameid: string;
  serverSeed: string;
  clientSeed: string;
  eosBlockId: string;
  timestampCreatedAt: string;
  nonce?: number;
}

interface ModalStore {
  openedModals: Record<EModalType, boolean>;
  toggleModal: (
    name: EModalType,
    action?: "open" | "close",
    data?: any,
  ) => void;
  data: Record<EModalType, any>;
  setData: (name: EModalType, data: any) => void;
}

export { EModalType, type EventData, type IModalData, type ModalStore };
