import api from "@/config/api";
import { APIResponse } from "@/types/api";
import { IBet } from "@/features/crash/types";

const placeBet = async (amount: number, autoCashout: number) => {
  return (
    await api.post<APIResponse<IBet>>("crash/place-bet", {
      amount,
      autoCashout,
    })
  ).data;
};

const cashout = async (): Promise<APIResponse<void>> => {
  return (await api.post<APIResponse<void>>("crash/cashout")).data;
};

export { placeBet, cashout };
