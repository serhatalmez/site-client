import { api } from "@/config/api";
import type { EKYCLevel } from "@/features/profile/constants";
import type { APIResponse } from "@/types/api";

import type {
  IKYCStatusResponse,
  IStatisticsResponse,
  SetSettingsPayloadInterface,
  SetSettingsResponseInterface,
} from "./types";

const getStatistics = async () => {
  return (await api.get<APIResponse<IStatisticsResponse>>("/user/statistics"))
    .data;
};

const getSumsubToken = async ({ level }: { level: EKYCLevel }) => {
  return api.get<APIResponse<string>>(`/kyc/token?level=${level}`);
};

const getKYCStatus = async () => {
  return api.get<APIResponse<IKYCStatusResponse>>("/kyc/status");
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
  getKYCStatus,
  getStatistics,
  getSumsubToken,
  setSettings,
};
