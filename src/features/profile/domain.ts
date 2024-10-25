import { api } from "@/config/api";

import {
  ICashierTransaction,
  IGameTransaction,
  IStatistics,
} from "@/contexts/ProfileContext/types";

import { APIResponse } from "@/types/api";

import { EKYCLevel } from "@/features/profile/constants";
import { IKYCStatus } from "./types";

const getGameTransactions = async () => {
  return (
    await api.get<APIResponse<IGameTransaction[]>>("/user/transactions/games")
  ).data;
};

const getCashierTransactions = async () => {
  return (
    await api.get<APIResponse<ICashierTransaction[]>>(
      "/user/transactions/cashier"
    )
  ).data;
};

const getStatistics = async () => {
  return (await api.get<APIResponse<IStatistics>>("/user/statistics")).data;
};

const getSumsubToken = async (level: EKYCLevel) => {
  return await api.get<APIResponse<string>>(`/user/kyc-token?level=${level}`);
};

const getKYCStatus = async () => {
  return await api.get<APIResponse<IKYCStatus>>("/user/kyc-status");
};

export {
  getGameTransactions,
  getCashierTransactions,
  getSumsubToken,
  getKYCStatus,
  getStatistics,
};
