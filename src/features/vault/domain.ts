import { api } from "@/config/api";
import type { Vault } from "@/contexts/VaultContext/types";
import type { APIResponse } from "@/types/api";

const getVault = async (): Promise<Vault> => {
  const response = await api.get<APIResponse<Vault>>("user/vault");
  return response.data.data as Vault;
};

const depositVault = async (amount: string): Promise<Vault> => {
  return (
    await api.post<APIResponse<Vault>>("user/vault/deposit", {
      amount: parseFloat(amount),
    })
  ).data.data as Vault;
};

const withdrawVault = async (amount: string): Promise<Vault> => {
  return (
    await api.post<APIResponse<Vault>>("user/vault/withdraw", {
      amount: parseFloat(amount),
    })
  ).data.data as Vault;
};

const lockVault = async ({
  days,
  hours,
}: {
  days: number;
  hours: number;
}): Promise<Vault> => {
  return (
    await api.post<APIResponse<Vault>>("user/vault/lock", {
      days,
      hours,
    })
  ).data.data as Vault;
};

export { depositVault, getVault, lockVault, withdrawVault };
