import { api } from "@/config/api";
import type { APIResponse } from "@/types/api";

import type { CheckEmailInterface, IEnableTwoFactor } from "./types";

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

const csgoldLink = async (email: string, password: string) => {
  return (
    await api.post<APIResponse<null>>("auth/csgold/link", {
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

const verifyTwoFactor = async (otp: string) => {
  return (
    await api.post<APIResponse<boolean>>("auth/2fa/verify", {
      code: otp,
    })
  ).data;
};

const checkEmail = async () => {
  return (
    await api.get<APIResponse<CheckEmailInterface | null>>("auth/check-email")
  ).data;
};

const resendVerificationEmail = async () => {
  return (await api.post<APIResponse<null>>("auth/resend-email")).data;
};

const changePassword = async (currentPassword: string, newPassword: string) => {
  return (
    await api.post<APIResponse<null>>("auth/change-password", {
      currentPassword,
      newPassword,
    })
  ).data;
};

const requestPasswordReset = async (email: string) => {
  return (
    await api.post<APIResponse<null>>("auth/password-reset", {
      email,
    })
  ).data;
};

const changePasswordBySignature = async (
  signature: string,
  newPassword: string,
) => {
  return (
    await api.post<APIResponse<null>>("auth/change-password-signature", {
      signature,
      newPassword,
    })
  ).data;
};

const removeEmail = async () => {
  return (await api.post<APIResponse<null>>("auth/remove-email")).data;
};

export {
  changePassword,
  changePasswordBySignature,
  checkEmail,
  csgoldLink,
  csgoldLogin,
  csgoldRegister,
  enableTwoFactor,
  logout,
  removeEmail,
  requestPasswordReset,
  resendVerificationEmail,
  verifyTwoFactor,
};
