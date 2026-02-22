/* eslint-disable @typescript-eslint/no-explicit-any */

import { BetResultModalData } from "@/components/modals/bet-result";
import type {
  CaseSkinInterface,
  CaseWithSkinsInterface,
} from "../battles/types";
import { Leaderboard } from "../leaderboard/types";
import type { IUser } from "../user/types";

enum EModalType {
  "CHANGE_USERNAME_REMINDER" = "CHANGE_USERNAME_REMINDER",
  "CASE_SELECTOR" = "CASE_SELECTOR",
  "REDEEM_AFFILIATE" = "REDEEM_AFFILIATE",
  "ENABLE_TWO_FACTOR" = "ENABLE_TWO_FACTOR",
  "VERIFY_TWO_FACTOR" = "VERIFY_TWO_FACTOR",
  "TIP_USER" = "TIP_USER",
  "CASHIER" = "CASHIER",
  "SELFBAN" = "SELFBAN",
  "MOBILECART" = "MOBILECART",
  "CASE_INSPECTOR" = "CASE_INSPECTOR",
  "INSPECT_REWARD_CASE" = "INSPECT_REWARD_CASE",
  "VAULT" = "VAULT",
  "XP_BREAKDOWN" = "XP_BREAKDOWN",
  "BIG_WIN" = "BIG_WIN",
  "OTHER_PROFILE" = "OTHER_PROFILE",
  "PROVABLY_FAIR" = "PROVABLY_FAIR",
  "INFO_MODAL" = "INFO_MODAL",
  "RULES_MODAL" = "RULES_MODAL",
  "RAIN_TIP" = "RAIN_TIP",
  "SSO_MODAL" = "SSO_MODAL",
  "PAST_RAFFLE_WINNERS" = "PAST_RAFFLE_WINNERS",
  "PASSWORD_RESET" = "PASSWORD_RESET",
  "CSGOLD_LINK" = "CSGOLD_LINK",
  "CREATE_AFFILIATE_BRANDING" = "CREATE_AFFILIATE_BRANDING",
  "BET_RESULT" = "BET_RESULT",
  "LEADERBOARD_DETAILS" = "LEADERBOARD_DETAILS",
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
  [EModalType.INSPECT_REWARD_CASE]: {
    response?: {
      data: {
        items: CaseSkinInterface[];
        rakeCase?: {
          price: number;
        };
      } | null;
    };
    id: string | number;
    name: string;
    imageUrl: string;
    price: number;
    items?: CaseSkinInterface[];
    timer?: string | number;
    rank?: string | null;
    keys?: number;
    initialTimer?: number;
    poolType?: string;
    isDepositCase?: boolean;
    isDaily?: boolean;
    inspecting: boolean;
  };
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
  [EModalType.CREATE_AFFILIATE_BRANDING]: {
    code: string | null;
  };
  [EModalType.BET_RESULT]: BetResultModalData;

  [EModalType.LEADERBOARD_DETAILS]: {
    leaderboard: Leaderboard;
  };
};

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

export { EModalType, type IModalData, type ModalStore };

