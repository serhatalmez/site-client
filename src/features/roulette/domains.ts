import { api } from "@/config/api";
import { ERouletteColors } from "@/contexts/RouletteContext/types";

import { IBet } from "@/features/roulette/types";

import { APIResponse } from "@/types/api";

const placeBet = async (amount: number, color: ERouletteColors) => {
  return (
    await api.post<APIResponse<IBet>>("roulette/place-bet", { amount, color })
  ).data;
};

export { placeBet };
