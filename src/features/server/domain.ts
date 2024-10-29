import { api } from "@/config/api";

import { APIResponse } from "@/types/api";
import { IServerInfo } from "@/features/server/types";

const getServerInfo = async (clientTimestamp: number) => {
  return (
    await api.get<APIResponse<IServerInfo>>(`/info?ct=${clientTimestamp}`)
  ).data;
};

export { getServerInfo };
