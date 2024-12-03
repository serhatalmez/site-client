import React, { createContext, useContext } from "react";

import type { IAdventContextType } from "@/contexts/AdventContext/types";
import {
  fetchAdvent as fetchAdventDomain,
  redeemAdventPrize as redeemAdventPrizeDomain,
} from "@/features/reward/domains";
const AdventContext = createContext<IAdventContextType | null>(null);

const AdventContextProvider = ({ children }: { children: React.ReactNode }) => {
  const redeemAdventPrize = async () => {
    const res = await redeemAdventPrizeDomain();
    return res.data.data;
  };

  const fetchAdvent = async () => {
    const res = await fetchAdventDomain();
    return res.data.data;
  };

  return (
    <AdventContext.Provider
      value={{
        redeemAdventPrize,
        fetchAdvent,
      }}
    >
      {children}
    </AdventContext.Provider>
  );
};

const useAdventContext = () => {
  return useContext(AdventContext) as Required<IAdventContextType>;
};

export { AdventContext, AdventContextProvider, useAdventContext };
