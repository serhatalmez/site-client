import type { SortingState } from "@tanstack/react-table";

import { api } from "@/config/api";
import type { EKYCLevel } from "@/features/profile/constants";
import type { APIResponse } from "@/types/api";
import { isBrowser } from "@/utils/is-browser";

import type {
  ICashierTransactionResponse,
  IGameTransactionResponse,
  IKYCStatusResponse,
  IStatisticsResponse,
  SetSettingsPayloadInterface,
  SetSettingsResponseInterface,
} from "./types";

const getGameTransactions = async (
  page: number,
  pageSize: number,
  sortFields: SortingState,
  type: string,
) => {
  if (!isBrowser()) {
    return;
  }

  const searchParams = new URLSearchParams({
    limit: pageSize.toString(),
    page: (page - 1).toString(),
    ...(sortFields.length > 0 && {
      sortBy: sortFields[0].id,
      sortType: sortFields[0].desc ? "desc" : "asc",
    }),
  });

  if (type) {
    searchParams.append("type", type === "SPIN" ? "ROULETTE" : type);
  }

  return (
    await api.get<APIResponse<IGameTransactionResponse>>(
      `/user/transactions/games?${searchParams}`,
    )
  ).data;
};

const getCashierTransactions = async (
  page: number,
  pageSize: number,
  sortFields: SortingState,
  types: string[],
) => {
  if (!isBrowser()) {
    return;
  }

  const searchParams = new URLSearchParams({
    limit: pageSize.toString(),
    page: (page - 1).toString(),
    ...(sortFields.length > 0 && {
      sortBy: sortFields[0].id,
      sortType: sortFields[0].desc ? "desc" : "asc",
    }),
  });

  types.forEach((type) => searchParams.append("type", type));

  return (
    await api.get<APIResponse<ICashierTransactionResponse>>(
      `/user/transactions/cashier?${searchParams}`,
    )
  ).data;
};

const getStatistics = async () => {
  return (await api.get<APIResponse<IStatisticsResponse>>("/user/statistics"))
    .data;
};

const getSumsubToken = async ({ level }: { level: EKYCLevel }) => {
  return api.get<APIResponse<string>>(`/user/kyc-token?level=${level}`);
};

const getKYCStatus = async () => {
  return api.get<APIResponse<IKYCStatusResponse>>("/user/kyc-status");
};

const setSettings = async (settings: SetSettingsPayloadInterface) => {
  return (
    await api.patch<APIResponse<SetSettingsResponseInterface>>(
      "user/settings",
      settings,
    )
  ).data;
};

const changeUsername = async (username: string) => {
  return (
    await api.post<APIResponse<string>>("/user/change-username", {
      username,
    })
  ).data;
};

export {
  changeUsername,
  getCashierTransactions,
  getGameTransactions,
  getKYCStatus,
  getStatistics,
  getSumsubToken,
  setSettings,
};
