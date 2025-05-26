import type {
  RakeCaseResponse,
  RankCaseResponse,
  RewardsInfoResponse,
  TPrizePoolType,
} from "@/features/battles/types";
import {
  fetchInfo,
  fetchRankcase,
  redeemRakeCase,
  redeemRankCase,
} from "@/features/reward/domains";
import type { APIResponse } from "@/types/api";

export const fetchRankcaseForUser = async (
  caseId: number,
): Promise<APIResponse<RankCaseResponse>> => {
  const response = await fetchRankcase(caseId);
  return response.data;
};

export const redeemRakeCaseForUser = async (
  poolType: TPrizePoolType = "daily",
): Promise<APIResponse<RakeCaseResponse>> => {
  const rakeType = poolType.toUpperCase() as "DAILY" | "WEEKLY" | "MONTHLY";

  const response = await redeemRakeCase(rakeType);
  return response.data;
};

export const redeemRankCaseForUser = async (
  caseId: number,
): Promise<APIResponse<RankCaseResponse>> => {
  const response = await redeemRankCase(caseId);
  return response.data;
};

export const fetchInfoUser = async (): Promise<
  APIResponse<RewardsInfoResponse>
> => {
  const response = await fetchInfo();
  return response.data;
};
