import { api } from "@/config/api";
import type {
  IEnableTwoFactor,
  IProfileUser,
  IUser,
} from "@/features/user/types";
import type { APIResponse } from "@/types/api";

const getMe = async () => {
  return (await api.get<APIResponse<IUser>>("user")).data;
};

const csgoldRegister = async (
  username: string,
  password: string,
  email: string,
  isSubscribed: boolean,
) => {
  return (
    await api.post<APIResponse<null>>("auth/csgold/register", {
      username,
      password,
      email,
      isSubscribed,
    })
  ).data;
};

const csgoldLogin = async (email: string, password: string) => {
  return (
    await api.post<APIResponse<null>>("auth/csgold/login", {
      email,
      password,
    })
  ).data;
};

const logout = async () => {
  return (await api.post<APIResponse<null>>("auth/logout")).data;
};

const enableTwoFactor = async () => {
  return (await api.get<APIResponse<IEnableTwoFactor>>("auth/2fa/enable")).data;
};

const fetchUserByUserId = async (userId: string) => {
  return (await api.get<APIResponse<IProfileUser>>(`user/profile/${userId}`))
    .data;
};

const verifyTwoFactor = async (otp: string) => {
  return (
    await api.post<APIResponse<boolean>>("auth/2fa/verify", {
      code: otp,
    })
  ).data;
};

const toggleBlock = async (userId: string) => {
  return api.post<APIResponse<boolean>>("user/toggle-block", { userId });
};

const selfBan = async (duration: number) => {
  return api.post<APIResponse<boolean>>("restriction/self-ban", {
    banDuration: duration,
  });
};

export {
  csgoldLogin,
  csgoldRegister,
  enableTwoFactor,
  fetchUserByUserId,
  getMe,
  logout,
  selfBan,
  toggleBlock,
  verifyTwoFactor,
};
