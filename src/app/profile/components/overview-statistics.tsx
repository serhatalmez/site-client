"use client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

import { Icons } from "@/constants/icons";
import { PROFILE_QUERY_KEYS } from "@/features/profile/constants";
import { getStatistics } from "@/features/profile/domain";
import type { IStatistics } from "@/features/profile/types";
import type { APIResponse } from "@/types/api";
import { commafy } from "@/utils/commafy";
import { LoadingWrapper } from "@/components/loading-wrapper";
import { getStatistics } from "@/features/profile/domain";
import { PROFILE_QUERY_KEYS } from "@/features/profile/constants";
import { IStatisticsResponse } from "@/features/profile/types";

interface IStatsConfig {
  label: string;
  key: keyof IStatisticsResponse;
}

const statsConfig: IStatsConfig[] = [
  {
    label: "Rewards Claimed",
    key: "rewardsClaimed",
  },
  {
    label: "Affiliate Revenue",
    key: "affiliateRevenue",
  },
  {
    label: "Deposited",
    key: "totalDeposited",
  },
  {
    label: "Biggest Win",
    key: "biggestWin",
  },
  {
    label: "Wagered",
    key: "totalWagered",
  },
  {
    label: "Affiliate Claims",
    key: "affiliateClaims",
  },
];

const OverviewStatistics = () => {
  const { data, isFetching } = useQuery({
    queryKey: [PROFILE_QUERY_KEYS.GET_STATISTICS],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 5000));
      return getStatistics();
    },
  });

  return (
    <div className="box-border flex size-full flex-col items-center gap-4 rounded-md border border-gray-secondary bg-gray-main p-4">
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center justify-center gap-3">
          <span className="font-medium">Statistics</span>
        </div>
      </div>
      <div className="h-px w-full bg-gray-17" />
      <div className="flex w-full items-center justify-center min-h-44">
        <LoadingWrapper loading={isFetching} className="size-full relative">
          {statsConfig !== null && (
            <div className="grid size-full grid-cols-2 gap-4 lg:grid-cols-3">
              {statsConfig.map((statistic, index) => (
                <div
                  key={index}
                  className="flex w-full flex-col items-center justify-center rounded-md border border-gray-b bg-gray-secondary px-6 py-4"
                >
                  <span className="text-sm font-light text-white/50">
                    {statistic.label}
                  </span>
                  <span className="flex items-center gap-1 text-lg font-semibold">
                    <Icons.Coin />
                    {commafy(data?.data[statistic.key])}
                  </span>
                </div>
              ))}
            </div>
          )}
        </LoadingWrapper>
      </div>
    </div>
  );
};

export default OverviewStatistics;
