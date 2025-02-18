import {
  Barcode,
  CreditCard,
  Gift,
  HandCoins,
  Landmark,
  User,
  Users,
} from "lucide-react";
import type { FunctionComponent, SVGProps } from "react";

import { Icons } from "@/constants/icons";
import type { EKYCLevel, EKYCStatus } from "@/features/profile/constants";

interface IGameTransaction {
  gameId: number;
  gameType: string;
  profit: number;
  betAmount: number;
  createdAt: number;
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

interface CashierTransactionType {
  type: string;
  icon: FunctionComponent<SVGProps<SVGSVGElement>>;
}

const CashierTransactions: CashierTransactionType[] = [
  { type: "Cashier", icon: Landmark },
  { type: "Bonus", icon: Gift },
  { type: "Tip", icon: HandCoins },
  { type: "Affiliate", icon: Users },
  { type: "Affiliate Claim", icon: Users },
  { type: "Staff Credit", icon: User },
  { type: "Vault", icon: Icons.Vault },
  { type: "Rank Cases", icon: Icons.Cases },
  { type: "Rake Case", icon: Icons.Cases },
  { type: "Rain", icon: Icons.Coin },
  { type: "Raffle", icon: Icons.Leaderboard },
  { type: "Leaderboard", icon: Icons.Leaderboard },
  { type: "Promocode", icon: Barcode },
  { type: "Giftcard", icon: CreditCard },
];

type TransactionStatus = "COMPLETED" | "PENDING" | "FAILED";

const STATUS_COLORS: Record<TransactionStatus, string> = {
  COMPLETED: "text-green-500",
  PENDING: "text-yellow-500",
  FAILED: "text-red-500",
} as const;

export type {
  CashierTransactionType,
  ICashierTransaction,
  ICashierTransactionResponse,
  IGameTransaction,
  IGameTransactionResponse,
  IKYCStatusResponse,
  IStatisticsResponse,
  ITransactionTableProps,
  TransactionStatus,
};
export { CashierTransactions, STATUS_COLORS };
