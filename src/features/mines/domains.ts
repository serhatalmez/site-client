import { api } from "@/config/api";
import type { APIResponse } from "@/types/api";

import type { MinesInterface } from "./types";

const getCurrentSession = async () => {
  return (await api.get<APIResponse<MinesInterface>>("mines")).data;
};

const placeMinesBet = async ({
  amount,
  mines,
}: {
  amount: number;
  mines: number;
}) => {
  return (
    await api.post<APIResponse<MinesInterface>>("mines/place-bet", {
      amount,
      mines,
    })
  ).data;
};

const cashoutMinesBet = async () => {
  return (await api.post<APIResponse<MinesInterface>>("mines/cash-out")).data;
};

const selectMinesTile = async ({ field }: { field: number }) => {
  return (
    await api.post<APIResponse<MinesInterface>>("mines/select-field", { field })
  ).data;
};

export { cashoutMinesBet, getCurrentSession, placeMinesBet, selectMinesTile };
