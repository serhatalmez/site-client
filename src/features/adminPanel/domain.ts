import { api } from "@/config/api";
import {
  ICashierTransaction,
  IGameTransaction,
} from "@/contexts/ProfileContext/types";

import { IUser } from "@/features/user/types";

import { APIResponse } from "@/types/api";

const fetchDataFromUser = async (userId: string) => {
  return (await api.get<APIResponse<IUser>>("admin/user")).data;
};

const fetchCashierTransactionsFromUser = async (userId: string) => {
  return (
    await api.get<APIResponse<ICashierTransaction[]>>(
      "admin/cashiertransactions"
    )
  ).data;
};

const fetchGameTransactionsFromUser = async (userId: string) => {
  return (
    await api.get<APIResponse<IGameTransaction[]>>("admin/gametransactions")
  ).data;
};

export {
  fetchDataFromUser,
  fetchCashierTransactionsFromUser,
  fetchGameTransactionsFromUser,
};
