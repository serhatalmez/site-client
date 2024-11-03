/* eslint-disable @typescript-eslint/no-explicit-any */
import type { IRakeCaseInfo, IRankCaseTimer } from "@/features/reward/types";
import type { APIResponse } from "@/types/api";

interface IRewardContextType {
  fetchRakeCaseForUser: () => Promise<APIResponse<IRakeCaseInfo>>;
  // JOSE_TYPE: (delete the comment and disable rule line after adding the type)
  redeemRakeCaseForUser: () => Promise<APIResponse<any>>;
  redeemRankCaseForUser: (caseId: number) => Promise<APIResponse<any>>;
  fetchRankcaseForUser: (
    caseId: number,
  ) => Promise<APIResponse<IRankCaseTimer>>;
}

export type { IRewardContextType };
