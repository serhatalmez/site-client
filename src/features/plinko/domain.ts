import { api } from "@/config/api";

import { APIResponse } from "@/types/api";

import { IBetResponse, IGetRoundResponse } from "@/features/plinko/types";
import { EPlinkoMode } from "./constants";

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

const getRound = async () => {
  return (await api.get<APIResponse<IGetRoundResponse>>("plinko/get-round"))
    .data;
};

const saveRound = async (
  x: number,
  y: number,
  rows: number,
  payoutIndex: number
) => {
  return (
    await api.post<APIResponse<{ yes: boolean }>>("plinko/save-round", {
      x,
      y,
      rows,
      payoutIndex,
    })
  ).data;
};

export { placeBet, getRound, saveRound };
