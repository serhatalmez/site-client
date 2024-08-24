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

interface IAffiliateChangeCodeForm {
  code: string;
}

export type { IAffiliate, IAffiliateChangeCodeForm };
