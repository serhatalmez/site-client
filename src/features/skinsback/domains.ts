import { api } from "@/config/api";

import { APIResponse } from "@/types/api";
import {
  SkinsbackGame,
  SkinsbackGetWithdrawResponse,
  SkinsbackMakeWithdrawResponse,
  SkinsbackMakeDepositResponse,
} from "@/features/skinsback/types";

const getSkinsbackWithdraw = async (game: SkinsbackGame) => {
  return (
    await api.get<APIResponse<SkinsbackGetWithdrawResponse>>(
      `/skinsback/withdraw?game=${game}`
    )
  ).data;
};

const makeSkinsbackWithdraw = async (game: SkinsbackGame, skinId: number) => {
  return (
    await api.post<APIResponse<SkinsbackMakeWithdrawResponse[]>>(
      `/skinsback/withdraw`,
      {
        game,
        skinId,
      }
    )
  ).data;
};

const makeSkinsbackDeposit = async () => {
  return (
    await api.post<APIResponse<SkinsbackMakeDepositResponse>>(
      `/skinsback/deposit`
    )
  ).data;
};

export { getSkinsbackWithdraw, makeSkinsbackWithdraw, makeSkinsbackDeposit };
