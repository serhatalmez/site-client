import type { FunctionComponent, SVGProps } from "react";

import type { EKYCLevel, EKYCStatus } from "@/features/profile/constants";
import type { ISkin } from "@/features/skin/types";

import { BattleMode, BattlePlayerMode } from "../battles/constants";
import { CaseSkinInterface, CaseWithSkinsInterface } from "../battles/types";
import { RollType } from "../dice/types";
import { RouletteColorsEnum } from "../spin/types";
import { RollType as RollTypeUpgrader } from "../upgrader/types";
import type { MinUser, FullUser } from "../user/types";

interface IGameTransaction {
  id: number;
  type:
    | "ROULETTE"
    | "UPGRADER"
    | "CRASH"
    | "BLACKJACK"
    | "CASE_BATTLES"
    | "PLINKO"
    | "COINFLIP"
    | "CASES"
    | "MINES"
    | "MATCH_BETTING"
    | "DICE"
    | null;
  amount: number;
  profit: number;
  createdAt: Date | null;
  status: TransactionStatus;
  details: GameDetailsType;
}

interface IGameTransactionResponse {
  bets: IGameTransaction[];
  total: number;
}

type TransactionDetailsType =
  | {
      type: "DAILY_REWARD";
      case: CaseSkinInterface[];
      skin: CaseSkinInterface;
    }
  | {
      type: "LEVEL_REWARD" | "BONUS_REWARD";
      case: CaseWithSkinsInterface;
      skin: CaseSkinInterface;
    }
  | {
      type: "LEADERBOARD";
      leaderboardName: string;
      position: number;
      points: number;
      payout: number;
      wager: number;
    }
  | {
      type: "TIP";
      fromUser?: MinUser;
      toUser?: MinUser;
    }
  | {
      type: "CASHIER";
      provider: "FIREBLOCKS";
      methodName: string;
      methodIcon: string;
      walletAddress: string;
      transactionHash: string;
      cryptoAmount: number;
      bonusAmount?: number;
    }
  | {
      type: "CASHIER";
      provider: "SKINSBACK";
      methodName: string;
      methodIcon: string;
      skin: { id: string; name: string; price: number; classid: string };
      bonusAmount?: number;
    }
  | {
      type: "CASHIER";
      provider: string;
      methodName: string;
      methodIcon: string;
      bonusAmount?: number;
    };

type GameDetailsType =
  | {
      type: "CASE_BATTLES";
      id: string;
      battleMode: BattleMode;
      userMode: BattlePlayerMode;
      cases: { case: CaseWithSkinsInterface; amount: number }[];
    }
  | {
      type: "CASES";
      case: CaseWithSkinsInterface;
      amount: number;
      skin: CaseSkinInterface[];
    }
  | {
      type: "DICE";
      amount: number;
      multiplier: number;
      rollType: RollType;
      winChance: number;
      won: boolean;
    }
  | {
      type: "ROULETTE";
      bets: {
        amount: number;
        multiplier: number;
        color: RouletteColorsEnum;
      }[];
      winningSide: RouletteColorsEnum | null;
    }
  | {
      type: "MINES";
      amount: number;
      multiplier: number;
      minesCount: number;
    }
  | {
      type: "UPGRADER";
      amount: number;
      multiplier: number;
      rollType: RollTypeUpgrader;
      winChance: number;
      skin: {
        name: string;
        image: string;
        price: number;
      };
      won: boolean;
    }
  | {
      type: "MATCH_BETTING";
      amount: number;
      picks: {
        team: string;
        odds: string;
      }[];
      payout: number;
      multiplier: string;
      status?: TransactionStatus;
      isCombo: boolean;
    };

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
  me: FullUser;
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
  GameDetailsType,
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
  TransactionDetailsType,
  TransactionStatus
};

