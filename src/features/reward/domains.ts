import { api } from "@/config/api";

import type { RakeCaseTypes } from "./types";

const fetchInfo = async () => {
  return api.get(`/rewards/info`);
};

const fetchRankcase = async (caseId: number) => {
  return api.get(`/rewards/rank-case/case-info/${caseId}`);
};

const redeemRakeCase = async ({ rakeType }: { rakeType: RakeCaseTypes }) => {
  return api.post("/rewards/rake-case/redeem", { rakeType });
};

const redeemRankCase = async (caseId: number) => {
  return api.post("/rewards/rank-case/redeem", { caseId });
};

export { fetchInfo, fetchRankcase, redeemRakeCase, redeemRankCase };
