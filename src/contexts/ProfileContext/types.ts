import type { EKYCLevel } from "@/features/profile/constants";
import type { IKYCStatus } from "@/features/profile/types";

// interface ICashierTransaction {
//   id: number;
//   type: string;
//   way: "INCOMING" | "OUTGOING";
//   amount?: number;
//   status: string;
//   createdAt: string;
// }

// interface ICashierTransactionResponse {
//   transactions: ICashierTransaction[];
//   total: number;
// }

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
  // getGameTransactions: (
  //   page: number,
  //   pageSize: number,
  // ) => Promise<APIResponse<IGameTransactionResponse>>;
  // getCashierTransactions: (
  //   page: number,
  //   pageSize: number,
  // ) => Promise<APIResponse<ICashierTransactionResponse>>;
  kycStatus: IKYCStatus | null;
  fetchTransactions: () => Promise<void>;
  getSumsubToken: (level: EKYCLevel) => Promise<string>;
  setAgreedToTerms: () => Promise<boolean>;
}

export type {
  // ICashierTransaction,
  // ICashierTransactionResponse,
  // IGameTransaction,
  // IGameTransactionResponse,
  IProfileContextType,
  IStatistics,
  ITransactionTableProps,
};
