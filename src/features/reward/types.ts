import type { ICase } from "../battles/types";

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
  rakeCase: ICase;
  isDecaying: boolean;
  timer: number;
}

interface IRakeCaseSkin {
  id: string;
  price: number;
  ticketStart: number;
  ticketEnd: number;
  ticketValue?: number;
}

export type { IRakeCaseInfo, IRakeCaseSkin, IRedeemRakeCase, IResultRankSkin };
