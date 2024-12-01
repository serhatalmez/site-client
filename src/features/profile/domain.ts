import { api } from "@/config/api";
import type {
  ICashierTransaction,
  IGameTransaction,
  IStatistics,
} from "@/contexts/ProfileContext/types";
import type { EKYCLevel } from "@/features/profile/constants";
import type { APIResponse } from "@/types/api";

import type { IKYCInfo } from "../user/types";
import type { IKYCStatus } from "./types";

const getGameTransactions = async () => {
  return (
    await api.get<APIResponse<IGameTransaction[]>>("/user/transactions/games")
  ).data;
};

const getCashierTransactions = async () => {
  return (
    await api.get<APIResponse<ICashierTransaction[]>>(
      "/user/transactions/cashier",
    )
  ).data;
};

const getStatistics = async () => {
  return (await api.get<APIResponse<IStatistics>>("/user/statistics")).data;
};

const getSumsubToken = async (level: EKYCLevel) => {
  return api.get<APIResponse<string>>(`/user/kyc-token?level=${level}`);
};

const getKYCStatus = async () => {
  return api.get<APIResponse<IKYCStatus>>("/user/kyc-status");
};

const setKycInfo = async (data: IKYCInfo) => {
  return api.post<APIResponse<boolean>>("/user/kyc/set-kyc-info", data);
};

const acceptTerms = async () => {
  return api.post<APIResponse<boolean>>("/user/accept-terms");
};

export {
  acceptTerms,
  getCashierTransactions,
  getGameTransactions,
  getKYCStatus,
  getStatistics,
  getSumsubToken,
  setKycInfo,
};
