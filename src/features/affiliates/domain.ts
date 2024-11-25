import { api } from "@/config/api";
import type {
  IAffilateReferral,
  IAffiliate,
} from "@/features/affiliates/types";
import type { APIResponse } from "@/types/api";

const getMyAffilate = async () => {
  return (await api.get<APIResponse<IAffiliate>>(`/affiliate/mine`)).data;
};

const changeAffiliateCode = async (code: string) => {
  return (await api.patch<APIResponse<IAffiliate>>(`/affiliate/code`, { code }))
    .data;
};

const claimAffiliate = async () => {
  return (await api.post<APIResponse<IAffiliate>>(`/affiliate/claim`)).data;
};

const getReferrals = async (page: number, limit: number) => {
  return (
    await api.get<APIResponse<IAffilateReferral[]>>(
      `/affiliate/refferals?page=${page}&limit=${limit}`,
    )
  ).data;
};

export { changeAffiliateCode, claimAffiliate, getMyAffilate, getReferrals };
