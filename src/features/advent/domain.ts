import { api } from "@/config/api";
import type { IGameTransaction } from "@/contexts/ProfileContext/types";
import type { APIResponse } from "@/types/api";

const getAdventData = async () => {
  return (
    await api.get<APIResponse<IGameTransaction[]>>("/user/transactions/games")
  ).data;
};

export { getAdventData };
