import { api } from "@/config/api";
import {
  ICashierTransaction,
  IGameTransaction,
} from "@/contexts/ProfileContext/types";
import { IUser } from "@/features/user/types";
import { APIResponse } from "@/types/api";
import { EActivityPeriod, EActivitySubType, EActivityType } from "./types";
import { IAffiliate } from "../affiliates/types";

const fetchDataFromUser = async (userId: string) => {
  return (await api.get<APIResponse<IUser>>(`admin/user/${userId}`)).data;
};
const fetchDataFromUserName = async (name: string): Promise<IUser[]> => {
  return (
    await api.get<APIResponse<IUser[]>>(`admin/user/all-by-names/${name}`)
  ).data.data;
};

const fetchCashierTransactionsFromUser = async (
  userId: string
): Promise<ICashierTransaction[]> => {
  return (
    await api.get<APIResponse<ICashierTransaction[]>>(
      `admin/user/wallet/cashier-transaction/${userId}`
    )
  ).data.data;
};

const fetchGameTransactionsFromUser = async (
  userId: string
): Promise<IGameTransaction[]> => {
  return (
    await api.get<APIResponse<IGameTransaction[]>>(
      `admin/user/wallet/game-transaction/${userId}`
    )
  ).data.data;
};

const creditOrRemoveBalanceUser = async (
  userId: string,
  balance: number,
  isCredit: boolean
) => {
  return (
    await api.post<APIResponse<IUser>>("admin/user/wallet/balance", {
      userId,
      balance,
      isCredit,
    })
  ).data;
};

const setBanUser = async (
  userId: string,
  isBan: boolean,
  minutes: number,
  isPermanent: boolean,
  description: string
) => {
  return (
    await api.post<APIResponse<IUser>>("admin/user/ban", {
      userId,
      isBan,
      minutes,
      isPermanent,
      description,
    })
  ).data;
};

const setMuteUser = async (
  userId: string,
  isMute: boolean,
  minutes: number,
  isPermanent: boolean,
  description: string
) => {
  return (
    await api.post<APIResponse<IUser>>("admin/user/mute", {
      userId,
      isMute,
      minutes,
      isPermanent,
      description,
    })
  ).data;
};
const setUserRole = async (userId: string, role: string) => {
  return (
    await api.post<APIResponse<IUser>>("admin/user/role", {
      userId,
      role,
    })
  ).data;
};
const setLockWithdrawUser = async (
  userId: string,
  amount: number,
  minutes: number,
  isPermanent: boolean,
  description: string
) => {
  return (
    await api.post<APIResponse<IUser>>("admin/user/lock-withdraw", {
      userId,
      amount,
      minutes,
      isPermanent,
      description,
    })
  ).data;
};

const creditPrizeRain = async (balance: number) => {
  return (
    await api.post<APIResponse<IUser>>("admin/rain/increase-prize", { balance })
  ).data;
};

const sendMessageAsSystem = async (message: string, room: string) => {
  return (
    await api.post<APIResponse<IUser>>("admin/message-system", {
      message,
      room,
    })
  ).data;
};
const getStaticsByTime = async (
  type: EActivityType,
  timeKey: string,
  period: EActivityPeriod,
  subType?: EActivitySubType
) => {
  return (
    await api.get<APIResponse<any>>("owner/Statics-By-Time", {
      params: {
        type,
        timeKey,
        period,
        subType,
      },
    })
  ).data;
};
const getAllStaticsByTime = async (
  timeKey: string,
  period: EActivityPeriod
) => {
  return (
    await api.get<APIResponse<any>>("owner/All-Statics-By-Time", {
      params: {
        timeKey,
        period,
      },
    })
  ).data;
};

const getUserAffiliate = async (userId: string) => {
  return (
    await api.get<APIResponse<IAffiliate>>(
      `admin/user/affliates-info/${userId}`
    )
  ).data;
};

export {
  setUserRole,
  fetchDataFromUser,
  fetchCashierTransactionsFromUser,
  fetchGameTransactionsFromUser,
  creditOrRemoveBalanceUser,
  setBanUser,
  setMuteUser,
  setLockWithdrawUser,
  creditPrizeRain,
  sendMessageAsSystem,
  getStaticsByTime,
  getAllStaticsByTime,
  fetchDataFromUserName,
  getUserAffiliate,
};
