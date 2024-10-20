import { api } from "@/config/api";

import {
  ICashierTransaction,
  IGameTransaction,
} from "@/contexts/ProfileContext/types";

import { APIResponse } from "@/types/api";

import { EKYCLevel } from "@/features/profile/constants";
import { IKYCStatus } from "./types";

const getGameTransactions = async () => {
  return (
    await api.get<APIResponse<IGameTransaction[]>>(
      "/user/me/transactions/games"
    )
  ).data;
};

const getCashierTransactions = async () => {
  return (
    await api.get<APIResponse<ICashierTransaction[]>>(
      "/user/me/transactions/cashier"
    )
  ).data;
};

const getSumsubToken = async (level: EKYCLevel) => {
  return await api.get<APIResponse<string>>(
    `/user/me/kyc-token?level=${level}`
  );
};

const getKYCStatus = async () => {
  return await api.get<APIResponse<IKYCStatus>>("/user/me/kyc-status");
};

export {
  getGameTransactions,
  getCashierTransactions,
  getSumsubToken,
  getKYCStatus,
};
