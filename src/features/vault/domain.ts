import { api } from "@/config/api";
import { Vault } from "@/contexts/VaultContext/types";
import type { APIResponse } from "@/types/api";

const getVault = async (): Promise<Vault> => {
  const response = await api.get<APIResponse<Vault>>("user/vault");
  return response.data.data;
};

const depositVault = async (amount: string): Promise<Vault> => {
  return (
    await api.post<APIResponse<Vault>>("user/vault/deposit", {
      amount: parseFloat(amount),
    })
  ).data.data;
};

const withdrawVault = async (amount: string): Promise<Vault> => {
  return (
    await api.post<APIResponse<Vault>>("user/vault/withdraw", {
      amount: parseFloat(amount),
    })
  ).data.data;
};

const lockVault = async (
  balance: string,
  lockUntil: string,
): Promise<Vault> => {
  return (
    await api.post<APIResponse<Vault>>("user/vault/lock", {
      lockUntil,
      amount: parseFloat(balance),
    })
  ).data.data;
};

export { getVault, depositVault, withdrawVault, lockVault };
