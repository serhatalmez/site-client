import type { EKYCLevel, EKYCStatus } from "@/features/profile/constants";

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

interface IGameTransactionResponse {
  transactions: IGameTransaction[];
  total: number;
}

interface ICashierTransaction {
  id: number;
  type: string;
  way: "INCOMING" | "OUTGOING";
  amount?: number;
  status: string;
  createdAt: string;
}

interface ICashierTransactionResponse {
  transactions: ICashierTransaction[];
  total: number;
}

interface ITransactionTableProps {
  endpoint: string;
}

interface IKYCStatusResponse {
  levelName: EKYCLevel;
  status: EKYCStatus;
}

interface IStatisticsResponse {
  rewardsClaimed: number;
  affiliateRevenue: number;
  totalDeposited: number;
  totalWagered: number;
  biggestWin: number;
  affiliateClaims: number;
}

export type {
  ICashierTransaction,
  ICashierTransactionResponse,
  IGameTransaction,
  IGameTransactionResponse,
  IKYCStatusResponse,
  IStatisticsResponse,
  ITransactionTableProps,
};
