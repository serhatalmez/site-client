import { api } from "@/config/api";
import type { APIResponse } from "@/types/api";

import type { RouletteColorsEnum, RoulettePlaceBetResponse } from "./types";

const placeBet = async ({
  amount,
  color,
}: {
  amount: number;
  color: RouletteColorsEnum;
}) => {
  return (
    await api.post<APIResponse<RoulettePlaceBetResponse>>(
      "roulette/place-bet",
      { amount, color },
    )
  ).data;
};

export { placeBet };
