import { api } from "@/config/api";
import type { Vault } from "@/contexts/VaultContext/types";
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

const lockVault = async (lockUntil: string): Promise<Vault> => {
  return (
    await api.post<APIResponse<Vault>>("user/vault/lock", {
      lockUntil,
    })
  ).data.data;
};

export { depositVault, getVault, lockVault, withdrawVault };
