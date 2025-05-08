import type { IProfileUser } from "@/components/modals/other-profile";
import { api } from "@/config/api";
import type {
  IEnableTwoFactor,
  ISetSettings,
  ISetSettingsResponse,
  IUser,
} from "@/features/user/types";
import type { APIResponse } from "@/types/api";

const getMe = async () => {
  return (await api.get<APIResponse<IUser>>("user")).data;
};

const logout = async () => {
  return (await api.post<APIResponse<null>>("auth/logout")).data;
};

const setUserSettings = async (settings: ISetSettings) => {
  return (
    await api.patch<APIResponse<ISetSettingsResponse>>(
      "user/settings",
      settings,
    )
  ).data;
};

const affiliateUse = async (code: string) => {
  return (
    await api.post<APIResponse<boolean>>("affiliate/use", {
      code,
    })
  ).data;
};

const enableTwoFactor = async () => {
  return (await api.get<APIResponse<IEnableTwoFactor>>("user/2fa/enable")).data;
};

const fetchUserByUserId = async (userId: string) => {
  return (await api.get<APIResponse<IProfileUser>>(`user/profile/${userId}`))
    .data;
};

const verifyTwoFactor = async (otp: string) => {
  return (
    await api.post<APIResponse<boolean>>("user/2fa/verify", {
      code: otp,
    })
  ).data;
};

const toggleBlock = async (userId: string) => {
  return api.post<APIResponse<boolean>>("user/toggle-block", { userId });
};

const selfBan = async (duration: number) => {
  return api.post<APIResponse<boolean>>("user/self-ban", {
    banDuration: duration,
  });
};

export {
  affiliateUse,
  enableTwoFactor,
  fetchUserByUserId,
  getMe,
  logout,
  selfBan,
  setUserSettings,
  toggleBlock,
  verifyTwoFactor,
};
