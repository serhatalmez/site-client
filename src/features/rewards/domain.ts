import { api } from "@/config/api";
import type {
  RakeCaseResponse,
  RankCaseResponse,
  RewardsInfoResponse,
} from "@/features/battles/types";
import type { RakeCaseTypes } from "@/features/rewards/types";
import type { APIResponse } from "@/types/api";

const fetchRankcaseForUser = async (
  caseId: number,
): Promise<APIResponse<RankCaseResponse>> => {
  return (
    await api.get<APIResponse<RankCaseResponse>>(
      `/reward/rank-case/case-info/${caseId}`,
    )
  ).data;
};

const redeemRakeCaseForUser = async (
  poolType: RakeCaseTypes = RakeCaseTypes.DAILY,
): Promise<APIResponse<RakeCaseResponse>> => {
  const rakeType = poolType.toUpperCase() as RakeCaseTypes;
  return (
    await api.post<APIResponse<RakeCaseResponse>>("/reward/rake-case/redeem", {
      rakeType,
    })
  ).data;
};

const redeemRankCaseForUser = async (
  caseId: number,
): Promise<APIResponse<RankCaseResponse>> => {
  return (
    await api.post<APIResponse<RankCaseResponse>>("/reward/rank-case/redeem", {
      caseId,
    })
  ).data;
};

const fetchInfoUser = async (): Promise<APIResponse<RewardsInfoResponse>> => {
  return (await api.get<APIResponse<RewardsInfoResponse>>("/reward/info")).data;
};

const claimRakeback = async (): Promise<APIResponse<null>> => {
  return await api.post("/reward/rakeback/claim");
};

export {
  fetchInfoUser,
  fetchRankcaseForUser,
  redeemRakeCaseForUser,
  redeemRankCaseForUser,
  claimRakeback,
};
