import { api } from "@/config/api";
import { APIResponse } from "@/types/api";
import { IBet } from "@/features/crash/types";

const placeBet = async (amount: number, autoCashOut?: number) => {
  return (
    await api.post<APIResponse<IBet>>("crash/place-bet", {
      amount,
      autoCashOut,
    })
  ).data;
};

const cashOutBet = async (): Promise<APIResponse<void>> => {
  return (await api.post<APIResponse<void>>("crash/cash-out-bet")).data;
};

export { placeBet, cashOutBet };
