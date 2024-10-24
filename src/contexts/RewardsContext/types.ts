import {
  IRakeCaseInfo,
  IRakeCaseSkin,
  IRankCaseTimer,
} from "@/features/reward/types";
import { APIResponse } from "@/types/api";

interface IRewardContextType {
  fetchRakeCaseForUser: () => Promise<APIResponse<IRakeCaseInfo>>;
  redeemRakeCaseForUser: () => Promise<APIResponse<any>>;
  redeemRankCaseForUser: (caseId: number) => Promise<APIResponse<any>>;
  fetchRankcaseForUser: (
    caseId: number
  ) => Promise<APIResponse<IRankCaseTimer>>;
}

export type { IRewardContextType };
