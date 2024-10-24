import { api } from "@/config/api";
import { APIResponse } from "@/types/api";

const fetchRakeCase = async () => {
  return await api.get("/rewards/rake-case/redeemable-amount");
};
const fetchRankcase = async (caseId: number) => {
  return await api.get(`/rewards/rank-case/case-info/${caseId}`);
};
const redeemRakeCase = async (): Promise<APIResponse<any>> => {
  return await api.post("/rewards/rake-case/redeem");
};

const redeemRankCase = async (caseId: number) => {
  return await api.post("/rewards/rank-case/redeem", { caseId });
};

export { fetchRakeCase, redeemRakeCase, redeemRankCase, fetchRankcase };
