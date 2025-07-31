import type { TransactionStatus } from "./types";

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

const STATUS_COLORS: Record<TransactionStatus, string> = {
  COMPLETED: "text-green-500",
  PENDING: "text-yellow-500",
  FAILED: "text-red-500",
} as const;

export {
  CASHIER_TRANSACTIONS_ALL_TABS,
  EKYCLevel,
  EKYCStatus,
  PROFILE_QUERY_KEYS,
  PROFILE_WITHDRAW_LOCK_TIMES,
  STATUS_COLORS,
};
