import type { GameHistory } from "@/app/provably-fair/page";
import { api } from "@/config/api";
import type {
  ICoinflip,
  ICreateCoinflip,
  IJoinCoinflip,
  Player,
} from "@/features/coinflip/types";
import type { APIResponse } from "@/types/api";

const getCoinflipHistory = async (page: number, limit: number) => {
  return (
    await api.get<APIResponse<GameHistory>>("coinflip/history", {
      params: { page, limit },
    })
  ).data;
};

const getActiveCoinflips = async () => {
  return (await api.get<APIResponse<ICoinflip[]>>("/coinflip")).data;
};

const getCoinflipWithId = async (id: string) => {
  return (await api.get<APIResponse<ICoinflip>>(`/coinflip/${id}`)).data;
};

const createCoinflip = async (coinflipData: ICreateCoinflip) => {
  return (
    await api.post<
      APIResponse<{
        id: string;
      }>
    >("/coinflip", coinflipData)
  ).data;
};

const joinCoinflip = async (coinflipData: IJoinCoinflip) => {
  return (await api.post<APIResponse<null>>(`/coinflip/join`, coinflipData))
    .data;
};

const callBot = async (id: string) => {
  return (
    await api.post<APIResponse<Player[]>>(`/coinflip/call-bot`, {
      id,
    })
  ).data;
};

export {
  callBot,
  createCoinflip,
  getActiveCoinflips,
  getCoinflipHistory,
  getCoinflipWithId,
  joinCoinflip,
};
