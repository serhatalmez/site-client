import { CreditCard, Gift, HandCoins, Landmark, Users } from "lucide-react";

import CasesIcon from "@/icons/cases.svg";
import DepositIcon from "@/icons/deposit.svg";
import LeaderboardIcon from "@/icons/leaderboard.svg";
import RewardsIcon from "@/icons/rewards.svg";
import PrizeIcon from "@/icons/rewards_medal.svg";
import UsersIcon from "@/icons/users.svg";
import VaultIcon from "@/icons/vault.svg";

import type {
  CashierTransactionsTabInterface,
  ProfileStatsConfigInterface,
  TransactionStatus,
} from "./types";

enum EKYCLevel {
  NONE = "none",
  LEVEL_1 = "level_1",
  LEVEL_2 = "level_2",
  LEVEL_3 = "level_3",
}

enum EKYCStatus {
  NOT_APPLIED = "NOT_APPLIED",
  PENDING = "PENDING",
  APPROVED = "APPROVED",
  REJECTED = "REJECTED",
}

const CASHIER_TRANSACTIONS_ALL_TABS: string[] = [
  "CASHIER",
  "GAMES",
  "TIP",
  "AFFILIATE_CLAIM",
  "STAFF_CREDIT",
  "VAULT",
  "RANKCASES",
  "RAKECASE",
  "RAIN",
  "RAFFLE",
  "LEADERBOARD",
  "PROMOCODE",
];

const PROFILE_QUERY_KEYS = {
  GET_STATISTICS: "GET_STATISTICS",
  GET_TRANSACTIONS: "GET_TRANSACTIONS",
  GET_BETS: "GET_BETS",
  GET_KYC_STATUS: "GET_KYC_STATUS",
  GET_SUMSUB_TOKEN: "GET_SUMSUB_TOKEN",
};

const PROFILE_WITHDRAW_LOCK_TIMES = [
  { label: "1d", value: 1 },
  { label: "3d", value: 3 },
  { label: "7d", value: 7 },
  { label: "14d", value: 14 },
  { label: "30d", value: 30 },
];

const PROFILE_STATS_CONFIG: ProfileStatsConfigInterface[] = [
  {
    label: "Rewards Claimed",
    key: "rewardsClaimed",
    icon: RewardsIcon,
  },
  {
    label: "Affiliate Revenue",
    key: "affiliateRevenue",
    icon: UsersIcon,
  },
  {
    label: "Deposited",
    key: "totalDeposited",
    icon: DepositIcon,
  },
  {
    label: "Biggest Win",
    key: "biggestWin",
    icon: PrizeIcon,
  },
  {
    label: "Total Play",
    key: "totalWagered",
    icon: LeaderboardIcon,
  },
];

const CASHIER_TRANSACTIONS_TABS: CashierTransactionsTabInterface[] = [
  {
    type: "All",
    trueType: CASHIER_TRANSACTIONS_ALL_TABS,
  },
  { type: "Cashier", icon: Landmark, trueType: ["CASHIER"] },
  { type: "Tip", icon: HandCoins, trueType: ["TIP"] },
  { type: "Vault", icon: VaultIcon, trueType: ["VAULT"] },
  { type: "Rewards", icon: CasesIcon, trueType: ["RANKCASES", "RAKECASE"] },
  { type: "Affiliates", icon: Users, trueType: ["AFFILIATE_CLAIM"] },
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

const STATUS_COLORS: Record<TransactionStatus, string> = {
  COMPLETED: "text-green-500",
  PENDING: "text-yellow-500",
  FAILED: "text-red-500",
} as const;

export {
  CASHIER_TRANSACTIONS_ALL_TABS,
  CASHIER_TRANSACTIONS_TABS,
  EKYCLevel,
  EKYCStatus,
  PROFILE_QUERY_KEYS,
  PROFILE_STATS_CONFIG,
  PROFILE_WITHDRAW_LOCK_TIMES,
  STATUS_COLORS,
};
