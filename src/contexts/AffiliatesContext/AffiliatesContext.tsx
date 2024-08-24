/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { IAffiliatesContextProps } from "@/contexts/AffiliatesContext/types";

import { useAppContext } from "@/contexts/AppContext";
import { IAffiliate } from "@/features/affiliates/types";

import {
  getMyAffilate,
  changeAffiliateCode as changeAffiliateCodeDomain,
  claimAffiliate as claimAffiliateDomain,
} from "@/features/affiliates/domain";

const AffiliatesContext = createContext<IAffiliatesContextProps>({
  affiliate: null,
  loading: true,
  changeAffiliateCode: async () => {},
  claimAffiliate: async () => {},
});

const AffiliatesContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { me } = useAppContext();

  const [affiliate, setAffiliate] = useState<IAffiliate | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!me) return;

    getMyAffilate().then((res) => {
      setAffiliate(res.data);
      setLoading(false);
    });
  }, [me]);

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
