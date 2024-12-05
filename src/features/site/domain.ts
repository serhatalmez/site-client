import { api } from "@/config/api";
import type { IServerInfo } from "@/features/site/types";
import type { APIResponse } from "@/types/api";

const getServerInfo = async () => {
  const clientTimestamp = Date.now();
  return (
    await api.get<APIResponse<IServerInfo>>(`/info?ct=${clientTimestamp}`)
  ).data;
};

export { getServerInfo };
