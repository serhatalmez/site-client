import { api } from "@/config/api";

import { ISetSettings, IUser } from "@/features/user/types";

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

const useAffiliate = async (code: string) => {
  return (
    await api.post<APIResponse<boolean>>("affiliate/use", {
      code,
    })
  ).data;
};


export { getMe, logout, setSettinngs, useAffiliate };
