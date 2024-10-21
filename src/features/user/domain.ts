import { api } from "@/config/api";

import { IEnableTwoFactor, ISetSettings, IUser } from "@/features/user/types";

import { APIResponse } from "@/types/api";

const getMe = async () => {
  return (await api.get<APIResponse<IUser>>("user/me")).data;
};

const logout = async () => {
  return (await api.post<APIResponse<null>>("auth/logout")).data;
};

const setSettinngs = async (settings: ISetSettings) => {
  return (await api.patch<APIResponse<IUser>>("user/me/settings", settings))
    .data;
};

const affiliateUse = async (code: string) => {
  return (
    await api.post<APIResponse<boolean>>("affiliate/use", {
      code,
    })
  ).data;
};

const enableTwoFactor = async () => {
  return (await api.get<APIResponse<IEnableTwoFactor>>("user/me/2fa/enable"))
    .data;
};

const verifyTwoFactor = async (otp: string) => {
  return (
    await api.post<APIResponse<boolean>>("user/me/2fa/verify", {
      code: otp,
    })
  ).data;
};

const blockUser = async (userId: string) => {
  return await api.post<APIResponse<boolean>>("user/me/blockUser", { userId });
};

const selfBan = async (duration: number) => {
  return await api.post<APIResponse<boolean>>("user/me/self-ban", {
    banDuration: duration,
  });
};

export {
  getMe,
  logout,
  setSettinngs,
  affiliateUse,
  enableTwoFactor,
  verifyTwoFactor,
  blockUser,
  selfBan,
};
