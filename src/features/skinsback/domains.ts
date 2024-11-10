import { api } from "@/config/api";

import { APIResponse } from "@/types/api";
import {
  SkinsbackGame,
  SkinsbackGetWithdrawResponse,
  SkinsbackMakeDepositResponse,
  SkinsbackPostWithdrawResponse,
} from "@/features/skinsback/types";

const getSkinsbackWithdraw = async (
  game: SkinsbackGame,
  page: number,
  sort: "asc" | "desc",
  minPrice: number | null,
  maxPrice: number | null,
  search: string | null
) => {
  const params = new URLSearchParams({ game, page: page.toString(), sort });

  if (minPrice !== null) params.append("minPrice", minPrice.toString());
  if (maxPrice !== null) params.append("maxPrice", maxPrice.toString());
  if (search !== null) params.append("search", search);

  return (
    await api.get<APIResponse<SkinsbackGetWithdrawResponse>>(
      `/skinsback/withdraw?${params.toString()}`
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
