import { api } from "@/config/api";

import { ISkin } from "@/features/skin/types";

import { APIResponse } from "@/types/api";

// TODO: Add query parameters
const getPaginatedSkins = async (query: Record<string, string>) => {
  return (
    await api.get<APIResponse<ISkin[]>>(
      `skin/paginated-skins?${new URLSearchParams(query).toString()}`
    )
  ).data;
};

export { getPaginatedSkins };
