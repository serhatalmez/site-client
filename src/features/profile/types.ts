import type { FunctionComponent, SVGProps } from "react";

import type { EKYCLevel, EKYCStatus } from "@/features/profile/constants";
import type { ISkin } from "@/features/skin/types";

import type { IUser } from "../user/types";

interface IGameTransaction {
  gameId: number;
  gameType: string;
  profit: number;
  betAmount: number;
  createdAt: number;
  result?: Partial<ISkin>;
  caseOpened?: string;
  additionalData?: Record<string, any>;
}

interface IGameTransactionResponse {
  transactions: IGameTransaction[];
  total: number;
}

interface ICashierTransaction {
  id: number;
  type: string | React.ReactNode;
  way: "INCOMING" | "OUTGOING";
  amount?: number;
  status: string | React.ReactNode;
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

interface CashierTransactionsTabInterface {
  type: string | React.ReactNode;
  icon?: FunctionComponent<SVGProps<SVGSVGElement>>;
  trueType: string[];
}

type TransactionStatus = "COMPLETED" | "PENDING" | "FAILED";

interface ProfileStatsConfigInterface {
  label: string | React.ReactNode;
  key: keyof IStatisticsResponse;
  icon: FunctionComponent<SVGProps<SVGSVGElement>>;
}

interface SetSettingsPayloadInterface {
  tradeUrl?: string;
  isAnon?: boolean;
  isPrivate?: boolean;
  language?:
    | "EN"
    | "ZH"
    | "HI"
    | "ES"
    | "AR"
    | "BN"
    | "PT"
    | "RU"
    | "UR"
    | "ID"
    | "FIL";
}

interface SetSettingsResponseInterface {
  tradeUrl: string;
  isAnon: boolean;
  isPrivate: boolean;
  language:
    | "EN"
    | "ZH"
    | "HI"
    | "ES"
    | "AR"
    | "BN"
    | "PT"
    | "RU"
    | "UR"
    | "ID"
    | "FIL";
}

interface OverviewItemProps {
  me: IUser;
}

interface ProfileButtonItemProps {
  title: string | React.ReactNode;
  description: string | React.ReactNode;
  icon: React.ReactNode;
  content: React.ReactNode;
  isActive: boolean;
  className?: string;
  contentClassName?: string;
}
export type {
  CashierTransactionsTabInterface,
  ICashierTransaction,
  ICashierTransactionResponse,
  IGameTransaction,
  IGameTransactionResponse,
  IKYCStatusResponse,
  IStatisticsResponse,
  ITransactionTableProps,
  OverviewItemProps,
  ProfileButtonItemProps,
  ProfileStatsConfigInterface,
  SetSettingsPayloadInterface,
  SetSettingsResponseInterface,
  TransactionStatus
};

