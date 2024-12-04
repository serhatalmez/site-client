import type { Dispatch, SetStateAction } from "react";

import type {
  IAffiliate,
  IAffiliateReferralResponse,
} from "@/features/affiliates/types";

interface IAffiliatesContextProps {
  affiliate: IAffiliate | null;
  loading: boolean;
  start: string;
  setStart: Dispatch<SetStateAction<string>>;
  end: string;
  setEnd: Dispatch<SetStateAction<string>>;
  changeAffiliateCode: (code: string) => Promise<void>;
  claimAffiliate: () => Promise<void>;
  selectedTab: string;
  setSelectedTab: (tab: string) => void;
  getReferrals: (
    page: number,
    pageSize: number,
  ) => Promise<IAffiliateReferralResponse>;
}

export type { IAffiliatesContextProps };
