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
  createdAt: Date;
}

interface IAffiliateReferral {
  id: string;
  user: {
    id: string;
    displayName: string;
    avatar: string;
  };
  activatedAt: Date;
  deposited: boolean;
  wagered: number;
}

interface IAffiliateReferralResponse {
  users: IAffiliateReferral[];
  total: number;
}

interface IAffiliateHistory {
  affiliate: string;
  wagered: number;
  earned: number;
  date: string;
}

interface IAffiliateChangeCodeForm {
  code: string;
}

interface UsedAffiliateCode {
  code: string;
  activatedAt: number;
  hasDeposited: boolean;
}

export type {
  IAffiliate,
  IAffiliateChangeCodeForm,
  IAffiliateHistory,
  IAffiliateReferral,
  IAffiliateReferralResponse,
  UsedAffiliateCode,
};
