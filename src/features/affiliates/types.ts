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

interface IAffilateReferral {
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

interface IAffiliateChangeCodeForm {
  code: string;
}

export type { IAffilateReferral, IAffiliate, IAffiliateChangeCodeForm };
