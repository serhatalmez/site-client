import { api } from "@/config/api";
import type { APIResponse } from "@/types/api";

import type { MinesInterface } from "./types";

const getCurrentSession = async () => {
  const response = await api.get<APIResponse<MinesInterface>>("mines");
  if (!response.data?.success || !response.data.data) {
    return null;
  }
  return response.data.data;
};

const placeMinesBet = async ({
  amount,
  mines,
}: {
  amount: number;
  mines: number;
}) => {
  const response = await api.post<APIResponse<MinesInterface>>(
    "mines/place-bet",
    { amount, mines },
  );

  if (!response || !response.data || !response.data.success) {
    return null;
  }

  const data = response.data;
  return data;
};

const cashoutMinesBet = async () => {
  const response =
    await api.post<APIResponse<MinesInterface>>("mines/cash-out");

  if (!response || !response.data || !response.data.success) {
    return null;
  }

  const data = response.data;
  return data;
};

const selectMinesTile = async ({ field }: { field: number }) => {
  const response = await api.post<APIResponse<MinesInterface>>(
    "mines/select-field",
    { field },
  );

  if (!response || !response.data || !response.data.success) {
    return null;
  }

  const data = response.data;
  return data;
};

export { cashoutMinesBet, getCurrentSession, placeMinesBet, selectMinesTile };
