import type { CaseWithSkinsInterface } from "../battles/types";

interface IRedeemRakeCase {
  redeemedAmount: {
    totalWin: number;
    skin: IRakeCaseSkin;
  };
  newPrizePoolAmount: number;
}

interface IRakeCaseInfo {
  rakeCase: CaseWithSkinsInterface;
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

enum RakeCaseTypes {
  "DAILY" = "DAILY",
  "WEEKLY" = "WEEKLY",
  "MONTHLY" = "MONTHLY",
}

export type { IRakeCaseInfo, IRedeemRakeCase };

export { RakeCaseTypes };
