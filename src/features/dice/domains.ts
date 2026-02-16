import { api } from "@/config/api";
import type { APIResponse } from "@/types/api";

import type { DiceBetInterface, DiceBetResult, DiceResultBox } from "./types";

const placeDiceBet = async (diceBet: DiceBetInterface) => {
  return (await api.post<APIResponse<DiceBetResult>>("dice/place-bet", diceBet))
    .data;
};

const fetchDiceHistory = async () => {
  return (await api.get<APIResponse<DiceResultBox[]>>("dice/history")).data;
};

export { fetchDiceHistory, placeDiceBet };

