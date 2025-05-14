import { api } from "@/config/api";
const fetchInfo = async () => {
  return api.get(`/rewards/info`);
};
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

const redeemRakeCase = async (rakeType: "DAILY" | "WEEKLY" | "MONTHLY") => {
  return api.post("/rewards/rake-case/redeem", { rakeType });
};

const redeemRankCase = async (caseId: number) => {
  return api.post("/rewards/rank-case/redeem", { caseId });
};

const fetchKeys = async (caseId: number) => {
  return api.get(`/rewards/rank-case/keys/${caseId}`);
};

export {
  fetchAllTimeWinsByUserId,
  fetchInfo,
  fetchKeys,
  fetchRakeCase,
  fetchRankcase,
  fetchRankCaseById,
  redeemRakeCase,
  redeemRankCase,
};
