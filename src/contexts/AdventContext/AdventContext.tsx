import React, { createContext, useContext } from "react";

import type { IAdventContextType } from "@/contexts/AdventContext/types";

const AdventContext = createContext<IAdventContextType | null>(null);

const AdventContextProvider = ({ children }: { children: React.ReactNode }) => {
  const getAdventData = async () => {
    return null;
  };

  return (
    <AdventContext.Provider
      value={{
        null: null,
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
