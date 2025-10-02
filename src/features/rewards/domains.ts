import { api } from "@/config/api";

import type { RakeCaseTypes } from "./types";

const fetchInfo = async () => {
  return api.get(`/reward/info`);
};

const fetchRankcase = async (caseId: number) => {
  return api.get(`/reward/rank-case/case-info/${caseId}`);
};

const redeemRakeCase = async (rakeType: RakeCaseTypes) => {
  return api.post("/reward/rake-case/redeem", { rakeType });
};

const redeemRankCase = async (caseId: number) => {
  return api.post("/reward/rank-case/redeem", { caseId });
};

export { fetchInfo, fetchRankcase, redeemRakeCase, redeemRankCase };
