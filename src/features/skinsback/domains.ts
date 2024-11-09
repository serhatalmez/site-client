import { api } from "@/config/api";

import { APIResponse } from "@/types/api";
import {
  SkinsbackGame,
  SkinsbackGetWithdrawResponse,
  SkinsbackMakeDepositResponse,
  SkinsbackPostWithdrawResponse,
} from "@/features/skinsback/types";

const getSkinsbackWithdraw = async (game: SkinsbackGame) => {
  return (
    await api.get<APIResponse<SkinsbackGetWithdrawResponse>>(
      `/skinsback/withdraw?game=${game}`
    )
  ).data;
};

const makeSkinsbackWithdraw = async (
  game: SkinsbackGame,
  skinIds: number[]
) => {
  return (
    await api.post<APIResponse<SkinsbackPostWithdrawResponse>>(
      `/skinsback/withdraw`,
      {
        game,
        skinIds,
      }
    )
  ).data;
};

const makeSkinsbackDeposit = async (game: SkinsbackGame) => {
  return (
    await api.post<APIResponse<SkinsbackMakeDepositResponse>>(
      `/skinsback/deposit`,
      { game }
    )
  ).data;
};

export { getSkinsbackWithdraw, makeSkinsbackWithdraw, makeSkinsbackDeposit };
