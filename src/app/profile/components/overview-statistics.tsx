"use client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useState } from "react";

import { Icons } from "@/constants/icons";
import { PROFILE_QUERY_KEYS } from "@/features/profile/constants";
import { getStatistics } from "@/features/profile/domain";
import type { IStatistics } from "@/features/profile/types";
import type { APIResponse } from "@/types/api";
import { commafy } from "@/utils/commafy";
import { LoadingWrapper } from "@/components/loading-wrapper";

interface IStatsConfig {
  label: string;
  value: number;
}

const OverviewStatistics = () => {
  const queryClient = useQueryClient();
  const [statsConfig, setStatsConfig] = useState<IStatsConfig[] | null>(null);

  // Fetch statistics using useQuery
  const { data: statisticsData, isLoading } = useQuery<
    APIResponse<IStatistics>
  >({
    queryKey: [PROFILE_QUERY_KEYS.GET_STATISTICS],
    queryFn: getStatistics,
  });

  // Update statistics in the query cache
  const updateStatistics = useCallback(
    (fetchedStatistics: IStatistics) => {
      queryClient.setQueryData<APIResponse<IStatistics>>(
        [PROFILE_QUERY_KEYS.GET_STATISTICS],
        (data) => {
          if (!data) return data;
          return {
            ...data,
            data: fetchedStatistics,
          };
        },
      );
    },
    [queryClient],
  );

  useEffect(() => {
    if (statisticsData?.data) {
      updateStatistics(statisticsData.data);
    }
  }, [statisticsData?.data]);

  // Format statistics into statsConfig whenever statisticsData changes
  useEffect(() => {
    if (statisticsData?.data) {
      const formattedStats: IStatsConfig[] = [
        {
          label: "Rewards Claimed",
          value: statisticsData.data.rewardsClaimed,
        },
        {
          label: "Affiliate Revenue",
          value: statisticsData.data.affiliateRevenue,
        },
        {
          label: "Deposited",
          value: statisticsData.data.totalDeposited,
        },
        {
          label: "Biggest Win",
          value: statisticsData.data.biggestWin,
        },
        {
          label: "Wagered",
          value: statisticsData.data.totalWagered,
        },
        {
          label: "Affiliate Claims",
          value: statisticsData.data.affiliateClaims,
        },
      ];
      setStatsConfig(formattedStats);
    }
  }, [statisticsData]);

  return (
    <div className="box-border flex size-full flex-col items-center gap-4 rounded-md border border-gray-secondary bg-gray-main p-4">
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center justify-center gap-3">
          <span className="font-medium">Statistics</span>
        </div>
      </div>
      <div className="h-px w-full bg-gray-17" />
      <div className="flex w-full">
        {isLoading && (
          <span className="whitespace-nowrap">Loading statistics...</span>
        )}
        {statsConfig !== null && !isLoading && (
          <div className="grid size-full min-h-48 grid-cols-2 gap-4 lg:grid-cols-3">
            {statsConfig.map((statistic, index) => (
              <div
                key={index}
                className="flex w-full flex-col items-center justify-center rounded-md border border-gray-b bg-gray-secondary px-6 py-4 md:w-auto"
              >
                <span className="text-sm font-light text-white/50">
                  {statistic.label}
                </span>
                <span className="flex items-center gap-1 text-lg font-semibold">
                  <Icons.Coin />
                  {commafy(statistic.value)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OverviewStatistics;
