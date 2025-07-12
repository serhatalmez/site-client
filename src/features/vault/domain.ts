import { api } from "@/config/api";
import type { APIResponse } from "@/types/api";

import type { VaultType } from "./types";

const getVault = async () => {
  return (await api.get<APIResponse<VaultType>>("user/vault")).data;
};

const depositVault = async (amount: string) => {
  return (
    await api.post<APIResponse<VaultType>>("user/vault/deposit", {
      amount: parseFloat(amount),
    })
  ).data;
};

const withdrawVault = async (amount: string) => {
  return (
    await api.post<APIResponse<VaultType>>("user/vault/withdraw", {
      amount: parseFloat(amount),
    })
  ).data;
};

const lockVault = async ({ days, hours }: { days: number; hours: number }) => {
  return (
    await api.post<APIResponse<VaultType>>("user/vault/lock", {
      days,
      hours,
    })
  ).data;
};

export { depositVault, getVault, lockVault, withdrawVault };
