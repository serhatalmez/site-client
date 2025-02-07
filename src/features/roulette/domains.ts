import type { IProvablyFair } from "@/app/provably-fair/page";
import { api } from "@/config/api";
import type { ERouletteColors } from "@/contexts/RouletteContext/types";
import type { IBet } from "@/features/roulette/types";
import type { APIResponse } from "@/types/api";

const placeBet = async (amount: number, color: ERouletteColors) => {
  return (
    await api.post<APIResponse<IBet>>("roulette/place-bet", { amount, color })
  ).data;
};

interface IGetRouletteHistory {
  rounds: IProvablyFair[];
  total: number;
}

const getRouletteHistory = async (page: number, pageSize: number) => {
  return (
    await api.get<APIResponse<IGetRouletteHistory>>("roulette/history", {
      params: { page, pageSize },
    })
  ).data;
};

export { getRouletteHistory, placeBet };
