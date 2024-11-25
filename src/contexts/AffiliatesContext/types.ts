import type {
  IAffilateReferral,
  IAffiliate,
} from "@/features/affiliates/types";

interface IAffiliatesContextProps {
  affiliate: IAffiliate | null;
  loading: boolean;
  changeAffiliateCode: (code: string) => Promise<void>;
  claimAffiliate: () => Promise<void>;
  selectedTab: string;
  setSelectedTab: (tab: string) => void;
  getReferrals: (
    page: number,
    pageSize: number,
  ) => Promise<IAffilateReferral[]>;
}

export type { IAffiliatesContextProps };
