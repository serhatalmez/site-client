import { api } from "@/config/api";

import { APIResponse } from "@/types/api";

import { IBetResponse } from "@/features/plinko/types";

const placeBet = async (
  amount: number,
  rowCount: number,
  mode: EPlinkoMode
) => {
  return (
    await api.post<APIResponse<IBetResponse>>("plinko/place-bet", {
      amount,
      rowCount,
      mode,
    })
  ).data;
};

export { placeBet };
