import { api } from "@/config/api";

import { ISkin } from "@/features/skin/types";

import { APIResponse } from "@/types/api";

// TODO: Add query parameters
const getPaginatedSkins = async () => {
  return (await api.post<APIResponse<ISkin>>("skin/paginated-skins")).data;
};

export { getPaginatedSkins };
