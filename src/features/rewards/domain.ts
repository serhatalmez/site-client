import { api } from "@/config/api";
import type {
  RakeCaseResponse,
  RankCaseResponse,
  RewardsInfoResponse,
  DailyInterface,
  DailyCaseRiskType,
  DailyCaseOpenResponse,
  RankCaseRedeemResponse,
} from "@/features/battles/types";
import { RakeCaseTypes } from "@/features/rewards/types";
import type { APIResponse } from "@/types/api";

const fetchRankcaseForUser = async (
  caseId: number,
): Promise<APIResponse<RankCaseResponse>> => {
  return (
    await api.get<APIResponse<RankCaseResponse>>(`/reward/case/${caseId}`)
  ).data;
};

const fetchDailyCaseForUser = async (
  type: DailyCaseRiskType,
): Promise<APIResponse<DailyInterface>> => {
  return (
    await api.get<APIResponse<DailyInterface>>(
      `/reward/daily/case?type=${type.toUpperCase()}`,
    )
  ).data;
};

const openDailyCaseForUser = async (
  type: DailyCaseRiskType,
): Promise<APIResponse<DailyCaseOpenResponse>> => {
  return (
    await api.post<APIResponse<DailyCaseOpenResponse>>(
      `/reward/daily/case/claim?type=${type.toUpperCase()}`,
    )
  ).data;
};

const reedemRankOrBonusCase = async (
  caseId: number,
): Promise<APIResponse<RankCaseRedeemResponse>> => {
  return (
    await api.post<APIResponse<RankCaseRedeemResponse>>("/reward/case/" + caseId + "/claim")
  ).data;
};

const fetchInfoUser = async (): Promise<APIResponse<RewardsInfoResponse>> => {
  return (await api.get<APIResponse<RewardsInfoResponse>>("/reward/info")).data;
};

const claimRakeback = async (): Promise<APIResponse<null>> => {
  return await api.post("/reward/rakeback/claim");
};

export {
  fetchDailyCaseForUser,
  fetchInfoUser,
  fetchRankcaseForUser,
  openDailyCaseForUser,
  reedemRankOrBonusCase,
  claimRakeback,
};
