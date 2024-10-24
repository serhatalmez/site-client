"use client";

import React, { createContext, useContext, useState } from "react";
import { IRewardContextType } from "./types";
import {
  fetchRakeCase,
  fetchRankcase,
  redeemRakeCase,
  redeemRankCase,
} from "@/features/reward/domains";
import { APIResponse } from "@/types/api";
import { IRakeCaseInfo, IRankCaseTimer } from "@/features/reward/types";

const RewardContext = createContext<IRewardContextType | null>(null);

const RewardContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [loading, setLoading] = useState(false);

  const fetchRakeCaseForUser = async (): Promise<
    APIResponse<IRakeCaseInfo>
  > => {
    setLoading(true);
    try {
      const response = await fetchRakeCase();
      return response.data;
    } finally {
      setLoading(false);
    }
  };

  const redeemRakeCaseForUser = async (): Promise<APIResponse<any>> => {
    setLoading(true);
    try {
      const response = await redeemRakeCase();
      return response.data;
    } finally {
      setLoading(false);
    }
  };

  const redeemRankCaseForUser = async (
    caseId: number
  ): Promise<APIResponse<any>> => {
    setLoading(true);
    try {
      const response = await redeemRankCase(caseId);
      return response.data;
    } finally {
      setLoading(false);
    }
  };

  const fetchRankcaseForUser = async (
    caseId: number
  ): Promise<APIResponse<IRankCaseTimer>> => {
    setLoading(true);
    try {
      const response = await fetchRankcase(caseId);
      return response.data;
    } finally {
      setLoading(false);
    }
  };

  return (
    <RewardContext.Provider
      value={{
        fetchRakeCaseForUser,
        redeemRakeCaseForUser,
        redeemRankCaseForUser,
        fetchRankcaseForUser,
      }}
    >
      {children}
    </RewardContext.Provider>
  );
};

const useRewardContext = () => {
  return useContext(RewardContext) as Required<IRewardContextType>;
};

export { RewardContext, RewardContextProvider, useRewardContext };
