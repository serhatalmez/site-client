"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import {
  depositVault as depositVaultApi,
  getVault,
  lockVault as lockVaultApi,
  withdrawVault as withdrawVaultApi,
} from "@/features/vault/domain";

import type { IVaultContextProps, Vault } from "./types";

const VaultContext = createContext<IVaultContextProps | null>(null);

const VaultContextProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [vault, setVault] = useState<Vault>({
    balanceLocked: "0",
    lockUntil: "0",
    userId: "",
    vaultId: "",
  });

  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
  const balance = me?.wallet.balance || 0.0;
  const [lock, setLock] = useState(false);

  const isLocked = useCallback((lockUntil: string) => {
    const isCurrentlyLocked =
      new Date(lockUntil).getTime() > new Date().getTime();
    setLock(isCurrentlyLocked);
    return isCurrentlyLocked;
  }, []);

  const fetchVault = useCallback(async () => {
    try {
      const response = await getVault();
      setVault(response);
      isLocked(response.lockUntil);
    } catch (error) {
      // Handle error silently
    }
  }, [isLocked]);

  const depositVault = useCallback(async (amount: string) => {
    try {
      const response = await depositVaultApi(amount);
      setVault(response);
    } catch (error) {
      // Handle error silently
    }
  }, []);

  const withdrawVault = useCallback(
    async (amount: string) => {
      try {
        if (isLocked(vault.lockUntil)) {
          return;
        }

        const response = await withdrawVaultApi(amount);
        setVault(response);
      } catch (error) {
        // Handle error silently
      }
    },
    [vault.lockUntil, isLocked],
  );

  const lockVault = useCallback(
    async (lockUntil: string) => {
      try {
        const response = await lockVaultApi(lockUntil);
        setVault(response);
        isLocked(response.lockUntil);
      } catch (error) {
        // Handle error silently
      }
    },
    [isLocked],
  );

  // Fetch vault data on mount
  useEffect(() => {
    fetchVault();
  }, [fetchVault]);

  return (
    <VaultContext.Provider
      value={{
        vault,
        balance,
        withdrawVault,
        setVault,
        lockVault,
        fetchVault,
        depositVault,
      }}
    >
      {children}
    </VaultContext.Provider>
  );
};

const useVaultContext = () => {
  const context = useContext(VaultContext);
  if (!context) {
    throw new Error(
      "useVaultContext must be used within a VaultContextProvider",
    );
  }
  return context;
};

export { useVaultContext, VaultContext, VaultContextProvider };
