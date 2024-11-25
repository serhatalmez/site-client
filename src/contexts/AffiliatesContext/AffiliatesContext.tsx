/* eslint-disable react-hooks/exhaustive-deps */

"use client";

import { createContext, useContext, useEffect, useState } from "react";

import type { IAffiliatesContextProps } from "@/contexts/AffiliatesContext/types";
import { useAppContext } from "@/contexts/AppContext";
import {
  changeAffiliateCode as changeAffiliateCodeDomain,
  claimAffiliate as claimAffiliateDomain,
  getMyAffilate,
  getReferrals as getReferralsDomain,
} from "@/features/affiliates/domain";
import type { IAffiliate } from "@/features/affiliates/types";

const AffiliatesContext = createContext<IAffiliatesContextProps | null>(null);

const AffiliatesContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { me } = useAppContext();

  const [affiliate, setAffiliate] = useState<IAffiliate | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState("overview");

  useEffect(() => {
    if (!me) return;

    getMyAffilate().then((res) => {
      setAffiliate(res.data);
      setLoading(false);
    });
  }, [me]);

  const getReferrals = async (page: number, pageSize: number) => {
    const res = await getReferralsDomain(page, pageSize);

    return res.data;
  };

  const changeAffiliateCode = async (code: string) => {
    const res = await changeAffiliateCodeDomain(code);

    setAffiliate(res.data);
  };

  const claimAffiliate = async () => {
    const res = await claimAffiliateDomain();

    setAffiliate(res.data);
  };

  return (
    <AffiliatesContext.Provider
      value={{
        affiliate,
        loading,
        changeAffiliateCode,
        claimAffiliate,
        selectedTab,
        setSelectedTab,
        getReferrals,
      }}
    >
      {children}
    </AffiliatesContext.Provider>
  );
};

const useAffiliatesContext = () => {
  return useContext(AffiliatesContext) as Required<IAffiliatesContextProps>;
};

export { AffiliatesContext, AffiliatesContextProvider, useAffiliatesContext };
