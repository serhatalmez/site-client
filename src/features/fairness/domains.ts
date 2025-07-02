import type { GameHistory } from "@/app/provably-fair/page";
import { api } from "@/config/api";
import type { APIResponse } from "@/types/api";

const getBattleHistory = async (page: number, limit: number) => {
  return (
    await api.get<APIResponse<GameHistory>>("/fairness/case-battles/history", {
      params: { page, limit },
    })
  ).data;
};

const getCaseHistory = async (page: number, limit: number) => {
  return (
    await api.get<APIResponse<GameHistory>>("/fairness/case-openings/history", {
      params: { page, limit },
    })
  ).data;
};

const getRouletteHistory = async (page: number, limit: number) => {
  return (
    await api.get<APIResponse<GameHistory>>("/fairness/roulette/history", {
      params: { page, limit },
    })
  ).data;
};

const getClientSeedPair = async () => {
  return (
    await api.get<{ clientSeed: string; serverSeed: string; nonce: string }>(
      "/fairness/seed-pair",
    )
  ).data;
};

export {
  getBattleHistory,
  getCaseHistory,
  getClientSeedPair,
  getRouletteHistory,
};
