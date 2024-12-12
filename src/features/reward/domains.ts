/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from "@/config/api";
import type { FetchAdventResponse } from "@/contexts/AdventContext/types";
import type { APIResponse } from "@/types/api";

const fetchRakeCase = async () => {
  return api.get("/rewards/rake-case/redeemable-amount");
};

const fetchRankcase = async (caseId: number) => {
  return api.get(`/rewards/rank-case/case-info/${caseId}`);
};

const fetchRankCaseById = async (caseName: string) => {
  return api.get(`/rewards/rank-case/case-info-name/${caseName}`);
};

const fetchAllTimeWinsByUserId = async () => {
  return api.get("/rewards/rank-case/all-time-vip-wins");
};

// JOSE_TYPE: (delete the comment and disable rule line after adding the type)
const redeemRakeCase = async (): Promise<APIResponse<any>> => {
  return api.post("/rewards/rake-case/redeem");
};

const redeemRankCase = async (caseId: number) => {
  return api.post("/rewards/rank-case/redeem", { caseId });
};

const fetchKeys = async (caseId: number) => {
  return api.get(`/rewards/rank-case/keys/${caseId}`);
};

const redeemAdventPrize = async () => {
  return api.post<APIResponse<FetchAdventResponse>>(`/rewards/advent/claim`);
};

const fetchAdvent = async () => {
  return api.get(`/rewards/advent`);
};

export {
  fetchAdvent,
  fetchAllTimeWinsByUserId,
  fetchKeys,
  fetchRakeCase,
  fetchRankcase,
  fetchRankCaseById,
  redeemAdventPrize,
  redeemRakeCase,
  redeemRankCase,
};
