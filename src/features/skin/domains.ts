import { api } from "@/config/api";
import type { ISkin } from "@/features/skin/types";
import type { APIResponse } from "@/types/api";

const getPaginatedSkins = async (query: Record<string, string>) => {
  return (
    await api.get<APIResponse<ISkin[]>>(
      `skin/paginated-skins?${new URLSearchParams(query).toString()}`,
    )
  ).data;
};

const getSkinByName = async (skinName: string) => {
  return (
    await api.get<APIResponse<ISkin>>(`skin/by-name?skinName=${skinName}`)
  ).data;
};

export { getPaginatedSkins, getSkinByName };
