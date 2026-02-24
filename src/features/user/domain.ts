import { api } from "@/config/api";
import type { ProfileUser, FullUser } from "@/features/user/types";
import type { APIResponse } from "@/types/api";

const getMe = async () => {
  return (await api.get<APIResponse<FullUser>>("user")).data;
};

const getUserById = async (userId: string) => {
  return (await api.get<APIResponse<ProfileUser>>(`user/profile/${userId}`))
    .data;
};

const toggleBlock = async (userId: string) => {
  return api.post<APIResponse<boolean>>("user/toggle-block", { userId });
};

const selfBan = async (duration: number) => {
  return api.post<APIResponse<boolean>>("restriction/self-ban", {
    banDuration: duration,
  });
};

export { getMe, getUserById, selfBan, toggleBlock };
