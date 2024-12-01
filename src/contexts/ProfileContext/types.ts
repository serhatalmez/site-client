import type { EKYCLevel } from "@/features/profile/constants";
import type { IKYCStatus } from "@/features/profile/types";

interface IGameTransaction {
  id: number;
  type: string;
  way: "INCOMING" | "OUTGOING";
  amount: number;
  status: string;
  xpGained: number;
  gameId: number;
  createdAt: string;
  transactionGameType: string;
}

interface ICashierTransaction {
  id: number;
  type: string;
  way: "INCOMING" | "OUTGOING";
  amount?: number;
  status: string;
  createdAt: string;
}

interface ITransactionTableProps {
  endpoint: string;
}

interface IStatistics {
  rewardsClaimed: number;
  affiliateRevenue: number;
  totalDeposited: number;
  totalWagered: number;
  biggestWin: number;
  affiliateClaims: number;
}

interface IProfileContextType {
  statistics: IStatistics;
  cashierTransactions: ICashierTransaction[];
  gameTransactions: IGameTransaction[];
  loading: boolean;
  error: string | null;
  kycStatus: IKYCStatus | null;
  fetchTransactions: () => Promise<void>;
  getSumsubToken: (level: EKYCLevel) => Promise<string>;
  setAgreedToTerms: () => Promise<boolean>;
}

export type {
  ICashierTransaction,
  IGameTransaction,
  IProfileContextType,
  IStatistics,
  ITransactionTableProps,
};
