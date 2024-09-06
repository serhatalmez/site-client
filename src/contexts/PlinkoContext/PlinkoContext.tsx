/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { IPlinkoContextProps } from "@/contexts/PlinkoContext/types";

import { IBetResponse } from "@/features/plinko/types";

import { placeBet as placeBetDomain } from "@/features/plinko/domain";
import { EPlinkoMode } from "@/features/plinko/constants";

const PlinkoContext = createContext<IPlinkoContextProps>({
  placeBet: async () => ({} as IBetResponse),
});

const PlinkoContextProvider = ({ children }: { children: React.ReactNode }) => {
  const placeBet = async (
    amount: number,
    rowCount: number,
    mode: EPlinkoMode
  ) => {
    const response = await placeBetDomain(amount, rowCount, mode);

    return response.data;
  };

  return (
    <PlinkoContext.Provider
      value={{
        placeBet,
      }}
    >
      {children}
    </PlinkoContext.Provider>
  );
};

const usePlinkoContext = () => {
  return useContext(PlinkoContext) as Required<IPlinkoContextProps>;
};

export { PlinkoContext, PlinkoContextProvider, usePlinkoContext };
