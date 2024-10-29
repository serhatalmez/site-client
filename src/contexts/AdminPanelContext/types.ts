import { IUser } from "@/features/user/types";
import { ICashierTransaction, IGameTransaction } from "../ProfileContext/types";
import {
  EActivityPeriod,
  EActivitySubType,
  EActivityType,
} from "@/features/adminPanel/types";
import { IAffiliate } from "@/features/affiliates/types";

interface IAdminContextProps {
  onSetUserRole: (userId: string, role: string) => Promise<IUser>;
  onFetchDataFromUserName: (name: string) => Promise<IUser[]>;
  onFetchDataFromUser: (userId: string) => void;
  onFetchAffliatesFromUser: (userId: string) => Promise<IAffiliate>;
  onFetchGameTransactionsFromUser: (
    userId: string
  ) => Promise<IGameTransaction[]>;
  onFetchCashierTransactionsFromUser: (
    userId: string
  ) => Promise<ICashierTransaction[]>;
  onCreditOrRemoveBalanceUser: (
    userId: string,
    balance: number,
    isCredit: boolean
  ) => void;
  onSetBanUser: (
    userId: string,
    isBan: boolean,
    minutes: number,
    isPermanent: boolean,
    description: string
  ) => void;
  onSetMuteUser: (
    userId: string,
    isMute: boolean,
    minutes: number,
    isPermanent: boolean,
    description: string
  ) => void;
  onSetLockWithdrawUser: (
    userId: string,
    amount: number,
    minutes: number,
    isPermanent: boolean,
    description: string
  ) => void;
  onCreditPrizeRain: (amount: number) => void;
  onSendMessageAsSystem: (message: string, room: string) => void;
  onFetchStaticsByTime: (
    type: EActivityType,
    timeKey: string,
    period: EActivityPeriod,
    subType?: EActivitySubType
  ) => Promise<{
    success: boolean;
    data: {
      type: string;
      subType?: string;
      timeKey: string;
      period: string;
      value: number;
    };
  }>;
  onFetchAllStaticsByTime: (timeKey: string, period: EActivityPeriod) => void;
  isOwner: boolean;
}

export type { IAdminContextProps };
