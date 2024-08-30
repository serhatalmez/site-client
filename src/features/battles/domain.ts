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

const createBattle = async (
  cases: ICreateBattleCase[],
  playerMode: EBattlePlayerMode,
  mode: EBattleMode
) => {
  return (
    await api.post<APIResponse<ICase>>("/cases/create-battle", {
      cases,
      playerMode,
      mode,
    })
  ).data;
};

export { getCases, getActiveBattles, createBattle };
