import { api } from "@/config/api";

import { APIResponse } from "@/types/api";

import {
  ICase,
  ICaseBattle,
  ICreateBattleCase,
} from "@/features/battles/types";
import { EBattleMode, EBattlePlayerMode } from "@/features/battles/constants";

const getCases = async () => {
  return (await api.get<APIResponse<ICase[]>>("/cases")).data;
};

const getActiveBattles = async () => {
  return (await api.get<APIResponse<ICaseBattle[]>>("/cases/battles")).data;
};

const getBattleWithId = async (id: string) => {
  return (await api.get<APIResponse<ICaseBattle>>(`/cases/battle/${id}`)).data;
};

const createBattle = async (
  cases: ICreateBattleCase[],
  playerMode: EBattlePlayerMode,
  mode: EBattleMode,
  goldenSpin: boolean,
  isPrivate: boolean
) => {
  return (
    await api.post<
      APIResponse<{
        id: string;
      }>
    >("/cases/battle/create", {
      cases,
      playerMode,
      mode,
      goldenSpin,
      isPrivate,
    })
  ).data;
};

const joinBattle = async (id: string, seat: number) => {
  return (
    await api.post<APIResponse<ICaseBattle>>(`/cases/battle/join`, {
      seat,
      id: id,
    })
  ).data;
};

const callBots = async (id: string) => {
  return (
    await api.post<APIResponse<ICaseBattle>>(`/cases/battle/call-bots`, {
      id: id,
    })
  ).data;
};

export {
  getCases,
  getActiveBattles,
  getBattleWithId,
  createBattle,
  joinBattle,
  callBots,
};
