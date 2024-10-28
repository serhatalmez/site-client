import { api } from "@/config/api";

import { IServerInfo } from "@/features/server/types";

const getServerInfo = async (clientTimestamp: number) => {
  return (await api.get<IServerInfo>(`/info?ct=${clientTimestamp}`)).data;
};

export { getServerInfo };
