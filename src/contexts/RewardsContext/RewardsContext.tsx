/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { createContext, useContext } from "react";

import {
  fetchRakeCase,
  fetchRankcase,
  redeemRakeCase,
  redeemRankCase,
  fetchKeys,
  fetchRankCaseById,
  fetchAllTimeWinsByUserId,
} from "@/features/reward/domains";
import type { IRakeCaseInfo, IRankCaseTimer } from "@/features/reward/types";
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

  // JOSE_TYPE: (delete the comment and disable rule line after adding the type)
  const redeemRakeCaseForUser = async (): Promise<APIResponse<any>> => {
    const response = await redeemRakeCase();
    return response.data;
  };

  const redeemRankCaseForUser = async (
    caseId: number,

    // JOSE_TYPE: (delete the comment and disable rule line after adding the type)
  ): Promise<APIResponse<any>> => {
    const response = await redeemRankCase(caseId);
    return response.data;
  };

  const fetchRankcaseForUser = async (
    caseId: number,
  ): Promise<APIResponse<IRankCaseTimer>> => {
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
