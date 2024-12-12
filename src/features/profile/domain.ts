import { api } from "@/config/api";
import type { IStatistics } from "@/contexts/ProfileContext/types";
import type { EKYCLevel } from "@/features/profile/constants";
import type {
  ICashierTransactionResponse,
  IGameTransactionResponse,
  IKYCStatus,
} from "@/features/profile/types";
import type { APIResponse } from "@/types/api";

import type { IKYCInfo } from "../user/types";

// const getGameTransactions = async (page: number, pageSize: number) => {
//   return (
//     await api.get<APIResponse<IGameTransactionResponse>>(
// "/user/transactions/games" +
//   `?limit=${pageSize}&offset=${(page - 1) * pageSize}`,
//     )
//   ).data;
// };

const getGameTransactions = async ({
  page,
  pageSize,
}: {
  page: number;
  pageSize: number;
}) => {
  return (
    await api.get<APIResponse<IGameTransactionResponse>>(
      "/user/transactions/games" +
        `?limit=${pageSize}&offset=${(page - 1) * pageSize}`,
    )
  ).data;
};

const getCashierTransactions = async ({
  page,
  pageSize,
}: {
  page: number;
  pageSize: number;
}) => {
  return (
    await api.post<APIResponse<ICashierTransactionResponse>>(
      "/user/transactions/cashier",
      {
        page,
        pageSize,
      },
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
