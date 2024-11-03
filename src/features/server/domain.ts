import { api } from "@/config/api";
import type { IServerInfo } from "@/features/server/types";
import type { APIResponse } from "@/types/api";

const getServerInfo = async (clientTimestamp: number) => {
  return (
    await api.get<APIResponse<IServerInfo>>(`/info?ct=${clientTimestamp}`)
  ).data;
};

export { getServerInfo };
