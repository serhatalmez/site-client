import { IRakeCaseInfo, IRankCaseTimer } from "@/features/reward/types";
import { APIResponse } from "@/types/api";

interface IRewardContextType {
  fetchRakeCaseForUser: () => Promise<APIResponse<IRakeCaseInfo>>;
  redeemRakeCaseForUser: () => Promise<void>;
  redeemRankCaseForUser: (caseId: number) => Promise<void>;
  fetchRankcaseForUser: (
    caseId: number
  ) => Promise<APIResponse<IRankCaseTimer>>;
}

export type { IRewardContextType };
