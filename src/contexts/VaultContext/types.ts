interface Vault {
  userId: string;
  vaultId: string;
  balanceLocked: string;
  lockUntil: string;
}

interface IVaultContextProps {
  vault: Vault;
  balance: number;
  setVault: (vault: Vault) => void;
  lockVault: (balance: string, lockUntil: string) => void;
  fetchVault: () => void;
  withdrawVault: (balance: string) => void;
  depositVault: (balance: string) => void;
}

export type { Vault, IVaultContextProps };
