import { api } from "@/config/api";

import { IUser } from "@/features/user/types";

import { APIResponse } from "@/types/api";

const getMe = async () => {
  return (await api.get<APIResponse<IUser>>("user/me")).data;
};

export { getMe };
