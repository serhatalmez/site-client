import { CreditCard, Gift, HandCoins, Landmark, Users } from "lucide-react";
import type { FunctionComponent, SVGProps } from "react";

import type { EKYCLevel, EKYCStatus } from "@/features/profile/constants";
import type { ISkin } from "@/features/skin/types";
import CasesIcon from "@/icons/cases.svg";
import LeaderboardIcon from "@/icons/leaderboard.svg";
import VaultIcon from "@/icons/vault.svg";

interface IGameTransaction {
  gameId: number;
  gameType: string;
  profit: number;
  betAmount: number;
  createdAt: number;
  result?: Partial<ISkin>;
  caseOpened?: string;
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
  trueType: string[];
}

const CashierTransactions: CashierTransactionType[] = [
  { type: "Cashier", icon: Landmark, trueType: ["CASHIER"] },
  { type: "Tip", icon: HandCoins, trueType: ["TIP"] },
  { type: "Vault", icon: VaultIcon, trueType: ["VAULT"] },
  { type: "Rewards", icon: CasesIcon, trueType: ["RANKCASES", "RAKECASE"] },
  { type: "Affiliates", icon: Users, trueType: ["AFFILIATE"] },
  {
    type: "Leaderboard",
    icon: LeaderboardIcon,
    trueType: ["LEADERBOARD", "RAFFLE"],
  },
  { type: "Gift Cards", icon: CreditCard, trueType: ["GIFTCARD"] },
  {
    type: "Bonus",
    icon: Gift,
    trueType: ["BONUS", "RAIN", "STAFF_CREDIT", "PROMOCODE"],
  },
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
