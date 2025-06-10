import type { ERouletteColors } from "@/app/spin/constants/types";
import { api } from "@/config/api";
import type { IBet } from "@/features/spin/types";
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

export { placeBet };
