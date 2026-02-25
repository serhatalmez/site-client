import type { CaseWithSkinsInterface } from "../battles/types";

interface IRakeCaseInfo {
  rakeCase: CaseWithSkinsInterface;
  isDecaying: boolean;
  time: number;
}


enum RakeCaseTypes {
  "DAILY" = "DAILY",
  "WEEKLY" = "WEEKLY",
  "MONTHLY" = "MONTHLY",
}

export type { IRakeCaseInfo };

export { RakeCaseTypes };
