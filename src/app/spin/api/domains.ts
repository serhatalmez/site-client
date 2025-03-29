import type { GameHistory } from "@/app/provably-fair/page";
import type { ERouletteColors } from "@/app/spin/constants/types";
import { api } from "@/config/api";
import type { IBet } from "@/features/roulette/types";
import type { APIResponse } from "@/types/api";

const placeBet = async ({
  amount,
  color,
}: {
  amount: number;
  color: ERouletteColors;
}) => {
  return (
    await api.post<APIResponse<IBet>>("roulette/place-bet", { amount, color })
  ).data;
};

const getRouletteHistory = async (page: number, limit: number) => {
  return (
    await api.get<APIResponse<GameHistory>>("roulette/history", {
      params: { page, limit },
    })
  ).data;
};

export { getRouletteHistory, placeBet };
