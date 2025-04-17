import type { RankCaseResponse } from "@/features/battles/types";
import {
  fetchKeys,
  fetchRakeCase,
  fetchRankcase,
  fetchRankCaseById,
  redeemRakeCase,
  redeemRankCase,
} from "@/features/reward/domains";
import type { IRakeCaseInfo } from "@/features/reward/types";
import type { APIResponse } from "@/types/api";

export const fetchRakeCaseForUser = async (): Promise<
  APIResponse<IRakeCaseInfo>
> => {
  const response = await fetchRakeCase();
  return response.data;
};

export const fetchRankcaseForUser = async (
  caseId: number,
): Promise<APIResponse<RankCaseResponse>> => {
  const response = await fetchRankcase(caseId);
  return response.data;
};

export const fetchKeysForUser = async (
  caseId: number,
): Promise<APIResponse<number>> => {
  const response = await fetchKeys(caseId);
  return response.data;
};

export const fetchRankCaseId = async (
  caseName: string,
): Promise<APIResponse<number>> => {
  const response = await fetchRankCaseById(caseName);
  return response.data;
};

export const redeemRakeCaseForUser = async (): Promise<
  APIResponse<RankCaseResponse>
> => {
  const response = await redeemRakeCase();
  return response.data;
};

export const redeemRankCaseForUser = async (
  caseId: number,
): Promise<APIResponse<RankCaseResponse>> => {
  const response = await redeemRankCase(caseId);
  return response.data;
};
