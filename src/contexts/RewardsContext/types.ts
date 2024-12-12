/* eslint-disable @typescript-eslint/no-explicit-any */
import type { IRakeCaseInfo } from "@/features/reward/types";
import type { APIResponse } from "@/types/api";

interface IRewardContextType {
  fetchRakeCaseForUser: () => Promise<APIResponse<IRakeCaseInfo>>;
  redeemRakeCaseForUser: () => Promise<APIResponse<any>>;
  redeemRankCaseForUser: (caseId: number) => Promise<APIResponse<any>>;
  fetchRankcaseForUser: (caseId: number) => Promise<APIResponse<any>>;
  fetchKeysForUser: (caseId: number) => Promise<APIResponse<number>>;
  fetchRankCaseId: (caseName: string) => Promise<APIResponse<number>>;
  fetchAllTimeWins: () => Promise<APIResponse<number>>;
}

export type { IRewardContextType };
