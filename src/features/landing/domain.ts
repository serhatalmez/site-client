import { api } from "@/config/api";
import type { APIResponse } from "@/types/api";

import type { WinsEvent } from "./types";

const getLastDrops = async (limit: number = 20) => {
  return (await api.get<APIResponse<WinsEvent[]>>(`/live/drops?limit=${limit}`))
    .data;
};

export { getLastDrops };
