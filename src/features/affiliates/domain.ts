import { api } from "@/config/api";
import type {
  IAffiliate,
  IAffiliateHistory,
  IAffiliateReferralResponse,
  UsedAffiliateCode,
} from "@/features/affiliates/types";
import type { APIResponse } from "@/types/api";

import type { IMinUser } from "../user/types";

const getMyAffiliate = async () => {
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
    await api.get<APIResponse<IAffiliateReferralResponse>>(
      `/affiliate/referrals?page=${page}&limit=${limit}`,
    )
  ).data;
};

const getUsedAffiliateCode = async () => {
  return (await api.get<APIResponse<UsedAffiliateCode>>(`/affiliate/used`))
    .data;
};

const affiliateUse = async (code: string) => {
  return (
    await api.post<APIResponse<boolean>>("/affiliate/use", {
      code,
    })
  ).data;
};

const getCodeAffiliateInfo = async (code: string) => {
  return (await api.get<APIResponse<IMinUser>>(`/affiliate/code/${code}`)).data;
};

const getAffiliateHistory = async (start: string, end: string) => {
  return (
    await api.get<APIResponse<IAffiliateHistory[]>>(
      `/affiliate/history?start=${start}&end=${end}`,
    )
  ).data;
};

export {
  affiliateUse,
  changeAffiliateCode,
  claimAffiliate,
  getAffiliateHistory,
  getCodeAffiliateInfo,
  getMyAffiliate,
  getReferrals,
  getUsedAffiliateCode,
};
