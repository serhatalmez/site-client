import { api } from "@/config/api";

import {
  CashierTransaction,
  GameTransaction,
} from "@/contexts/UserContext/types";

import { APIResponse } from "@/types/api";

const getGameTransactions = async () => {
  return (
    await api.get<APIResponse<GameTransaction[]>>("/user/me/transactions/games")
  ).data;
};

const getCashierTransactions = async () => {
  return (
    await api.get<APIResponse<CashierTransaction[]>>(
      "/user/me/transactions/cashier"
    )
  ).data;
};

export { getGameTransactions, getCashierTransactions };
