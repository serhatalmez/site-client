import type { IMinUser } from "../user/types";

interface IAffiliate {
  id: string;
  ownerId: string;
  code: string;
  level: number;
  usersCount: number;
  uniqueDepositorsCount: number;
  totalDeposited: number;
  totalEarnings: number;
  totalWagered: number;
  waitingClaimAmount: number;
  minClaimAmount: number;
  totalClaimed: number;
  activeReferrals: number;
  activeUsersCount: number;
  createdAt: Date;
}

interface IAffiliateReferral {
  id: number;
  state: "ACTIVE" | "INACTIVE" | "STOLEN";
  activatedAt: string;
  deactivatedAt: null | string;
  totalWagered: number;
  totalDeposited: number;
  user: IMinUser;
}

interface IAffiliateReferralResponse {
  users: IAffiliateReferral[];
  total: number;
}

interface UsedAffiliateCode {
  code: string;
  activatedAt: number;
  hasDeposited: boolean;
}

interface IAffiliateHistory {
  wagered: number;
  earned: number;
  date: string;
}

export type {
  IAffiliate,
  IAffiliateHistory,
  IAffiliateReferral,
  IAffiliateReferralResponse,
  UsedAffiliateCode,
};
