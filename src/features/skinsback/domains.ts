import { api } from "@/config/api";
import type {
  SkinsbackGame,
  SkinsbackGetWithdrawResponse,
  SkinsbackMakeDepositResponse,
  SkinsbackPostWithdrawResponse,
} from "@/features/skinsback/types";
import type { APIResponse } from "@/types/api";

const getSkinsbackWithdraw = async (game: SkinsbackGame) => {
  return (
    await api.get<APIResponse<SkinsbackGetWithdrawResponse>>(
      `/skinsback/withdraw?game=${game}`,
    )
  ).data;
};

const makeSkinsbackWithdraw = async (
  game: SkinsbackGame,
  skinIds: number[],
) => {
  return (
    await api.post<APIResponse<SkinsbackPostWithdrawResponse>>(
      `/skinsback/withdraw`,
      {
        game,
        skinIds,
      },
    )
  ).data;
};

const makeSkinsbackDeposit = async () => {
  return (
    await api.post<APIResponse<SkinsbackMakeDepositResponse>>(
      `/skinsback/deposit`,
    )
  ).data;
};

export { getSkinsbackWithdraw, makeSkinsbackDeposit, makeSkinsbackWithdraw };
