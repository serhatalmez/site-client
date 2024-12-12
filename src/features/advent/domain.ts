import { api } from "@/config/api";
import type { APIResponse } from "@/types/api";

import type { IGameTransaction } from "../profile/types";

const getAdventData = async () => {
  return (
    await api.get<APIResponse<IGameTransaction[]>>("/user/transactions/games")
  ).data;
};

export { getAdventData };
