import React, { createContext, useContext } from "react";

import type { IAdventContextType } from "@/contexts/AdventContext/types";
import { redeemAdventPrize as redeemAdventPrizeDomain } from "@/features/reward/domains";
const AdventContext = createContext<IAdventContextType | null>(null);

const AdventContextProvider = ({ children }: { children: React.ReactNode }) => {
  const redeemAdventPrize = async () => {
    const res = await redeemAdventPrizeDomain();
    return res.data;
  };

  return (
    <AdventContext.Provider
      value={{
        redeemAdventPrize,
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
