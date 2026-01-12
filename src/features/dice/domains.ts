import { api } from "@/config/api";
import type { APIResponse } from "@/types/api";

import type { DiceInterface } from "./types";

const placeDiceBet = async ({
  amount,
  percentage,
}: {
  amount: number;
  percentage: number;
}) => {
  return (
    await api.post<APIResponse<DiceInterface>>("dice/place-bet", {
      amount,
      percentage,
    })
  ).data;
};


export { placeDiceBet };

