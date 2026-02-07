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
} from "@/features/rewards/domains";
import type { RakeCaseTypes } from "@/features/rewards/types";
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
  const rakeType = poolType.toUpperCase();

  const response = await redeemRakeCase(rakeType as RakeCaseTypes);
  return response.data;
};

export const redeemRankCaseForUser = async (
  caseId: number,
): Promise<APIResponse<RankCaseResponse>> => {
  const response = await redeemRankCase(caseId);
  return response.data;
};

// export const fetchInfoUser = async (): Promise<
//   APIResponse<RewardsInfoResponse>
// > => {
//   const response = await fetchInfo();
//   return response.data;
// };
