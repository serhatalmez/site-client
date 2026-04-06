import { api } from "@/config/api";
import type {
  SkinsbackGame,
  SkinsbackGetWithdrawResponse,
  SkinsbackMakeDepositResponse,
  SkinsbackPostWithdrawResponse,
} from "@/features/skinsback/types";
import type { APIResponse } from "@/types/api";

const getSkinsbackWithdraw = async (
  game: SkinsbackGame,
  page: number,
  sort: "asc" | "desc",
  minPrice: number | null,
  maxPrice: number | null,
  search: string | null,
) => {
  const params = new URLSearchParams({
    method: game.toUpperCase(),
    page: page.toString(),
    sort,
  });

  if (minPrice !== null) params.append("minPrice", minPrice.toString());
  if (maxPrice !== null) params.append("maxPrice", maxPrice.toString());
  if (search !== null) params.append("search", search);

  return (
    await api.get<APIResponse<SkinsbackGetWithdrawResponse>>(
      `/skinsback/withdraw?${params.toString()}`,
    )
  ).data;
};

const makeSkinsbackWithdraw = async (
  game: SkinsbackGame,
  skinIds: number[],
) => {
  return (
    await api.post<APIResponse<SkinsbackPostWithdrawResponse>>(
      `/skinsback/withdraw?method=${game.toUpperCase()}`,
      {
        skinIds,
        method: game,
      },
    )
  ).data;
};

const makeSkinsbackDeposit = async (game: SkinsbackGame) => {
  return (
    await api.post<APIResponse<SkinsbackMakeDepositResponse>>(
      `/skinsback/deposit?method=${game.toUpperCase()}`,
    )
  ).data;
};

export { getSkinsbackWithdraw, makeSkinsbackDeposit, makeSkinsbackWithdraw };
