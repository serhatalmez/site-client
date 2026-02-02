import { api } from "@/config/api";
import type { APIResponse } from "@/types/api";

import type { DiceBetInterface, DiceBetResult } from "./types";

const placeDiceBet = async (diceBet: DiceBetInterface) => {
  return (await api.post<APIResponse<DiceBetResult>>("dice/place-bet", diceBet))
    .data;
};

export { placeDiceBet };

