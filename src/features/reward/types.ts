interface IRedeemRakeCase {
  redeemedAmount: {
    totalWin: number;
    skin: IRakeCaseSkin;
  };
  newPrizePoolAmount: number;
}
interface IResultRankSkin {
  totalWin: number;
  skins: {
    ticketValue: number;
    id: number;
    name: string;
    price: number;
    ticketStart: number;
    ticketEnd: number;
  }[];
}

interface IRakeCaseInfo {
  redeemableAmount: number;
  isDecaying: boolean;
  time: number;
}
interface IRakeCaseSkin {
  id: string;
  price: number;
  ticketStart: number;
  ticketEnd: number;
  ticketValue?: number;
}

interface ICase {
  id: number;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  type: "NORMAL" | "RANK" | "LOW_RISK" | "MEDIUM_RISK" | "HIGH_RISK";
  description: string | null;
  price: number;
  imageUrl: string;
  isRankCase: boolean;
  cooldownPeriod: number | null;
}

interface IRankCaseTimer {
  caseInfo: ICase;
  timer: Date;
}

export type {
  IRedeemRakeCase,
  IRakeCaseInfo,
  IRakeCaseSkin,
  ICase,
  IRankCaseTimer,
  IResultRankSkin,
};
