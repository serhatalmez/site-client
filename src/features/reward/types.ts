import type { ICase } from "../battles/types";

interface IRedeemRakeCase {
  redeemedAmount: {
    totalWin: number;
    skin: IRakeCaseSkin;
  };
  newPrizePoolAmount: number;
}

interface IRakeCaseInfo {
  rakeCase: ICase;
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

export type { IRakeCaseInfo, IRedeemRakeCase };
