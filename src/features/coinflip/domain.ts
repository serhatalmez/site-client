import type { GameHistory } from "@/app/provably-fair/page";
import { api } from "@/config/api";
import type { APIResponse } from "@/types/api";

const getCoinflipHistory = async (page: number, limit: number) => {
  return (
    await api.get<APIResponse<GameHistory>>("coinflip/history", {
      params: { page, limit },
    })
  ).data;
};

export { getCoinflipHistory };
