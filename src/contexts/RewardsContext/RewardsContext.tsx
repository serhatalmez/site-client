"use client";

import React, { createContext, useContext } from "react";

import type { RankCaseResponse } from "@/features/battles/types";
import {
  fetchAllTimeWinsByUserId,
  fetchKeys,
  fetchRakeCase,
  fetchRankcase,
  fetchRankCaseById,
  redeemRakeCase,
  redeemRankCase,
} from "@/features/reward/domains";
import type { IRakeCaseInfo } from "@/features/reward/types";
import type { APIResponse } from "@/types/api";

import type { IRewardContextType } from "./types";

const RewardContext = createContext<IRewardContextType | null>(null);

const RewardContextProvider = ({ children }: { children: React.ReactNode }) => {
  const fetchRakeCaseForUser = async (): Promise<
    APIResponse<IRakeCaseInfo>
  > => {
    const response = await fetchRakeCase();
    return response.data;
  };

  const redeemRakeCaseForUser = async (): Promise<
    APIResponse<RankCaseResponse>
  > => {
    const response = await redeemRakeCase();
    return response.data;
  };

  const redeemRankCaseForUser = async (
    caseId: number,
  ): Promise<APIResponse<RankCaseResponse>> => {
    const response = await redeemRankCase(caseId);
    return response.data;
  };

  const fetchRankcaseForUser = async (
    caseId: number,
  ): Promise<APIResponse<RankCaseResponse>> => {
    const response = await fetchRankcase(caseId);
    return response.data;
  };

  const fetchKeysForUser = async (
    caseId: number,
  ): Promise<APIResponse<number>> => {
    const response = await fetchKeys(caseId);
    return response.data;
  };

  const fetchRankCaseId = async (
    caseName: string,
  ): Promise<APIResponse<number>> => {
    const response = await fetchRankCaseById(caseName);
    return response.data;
  };
  const fetchAllTimeWins = async (): Promise<APIResponse<number>> => {
    const response = await fetchAllTimeWinsByUserId();
    return response.data;
  };

  return (
    <RewardContext.Provider
      value={{
        fetchRakeCaseForUser,
        redeemRakeCaseForUser,
        redeemRankCaseForUser,
        fetchRankcaseForUser,
        fetchKeysForUser,
        fetchRankCaseId,
        fetchAllTimeWins,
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
