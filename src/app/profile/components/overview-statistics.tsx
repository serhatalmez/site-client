"use client";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

import { Icons } from "@/constants/icons";
import { commafy } from "@/utils/commafy";
import { LoadingWrapper } from "@/components/loading-wrapper";

interface IStatsConfig {
  label: string;
  value: number;
}

const OverviewStatistics = () => {
  const queryClient = useQueryClient();
  // const [statistics, setStatistics] = useState<IStatistics | null>(null);
  const [statsConfig, setStatsConfig] = useState<IStatsConfig[] | null>(null);
  const [loading, setLoading] = useState(true);

  // const fetchStatistics = useCallback((statistics: IStatistics) => {
  //   queryClient.setQueryData<APIResponse<IStatistics>>(
  //     ["statistics"],
  //     ([PROFILE_QUERY_KEYS.GET_STATISTICS],
  //     (data) => {
  //       if (!data) return data;

  //       return {
  //         ...data,
  //         data: statistics,
  //       };
  //     }),
  //   );
  // });

  // const fetchStatistics = useCallback()
  // useEffect(() => {

  // const statsConfig = [
  //   {
  //     label: "Rewards Claimed",å
  //     value: statistics.rewardsClaimed,
  //   },
  //   {å
  //     label: "Affiliate Revenue",
  //     value: statistics.affiliateRevenue,
  //   },
  //   {
  //     label: "Deposited",
  //     value: statistics.totalDåeposited,
  //   },
  //   {
  //     label: "Biggest Win",
  //     value: statistics.biggestWin,
  //   },
  //   {
  //     label: "Wagered",
  //     value: statistics.totalWagered,
  //   },
  //   {
  //     label: "Affiliate Claims",
  //     value: statistics.affiliateClaims,
  //   },
  // ];

  return (
    <div className="box-border flex size-full flex-col items-center gap-4 rounded-md border border-gray-secondary bg-gray-main p-4">
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center justify-center gap-3">
          <span className="font-medium">Statistics</span>
        </div>
      </div>
      <div className="h-px w-full bg-gray-17" />
      <div className="flex w-full items-center justify-center min-h-[250px]">
        <LoadingWrapper loading={loading}>
          {statsConfig !== null && (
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
        </LoadingWrapper>
      </div>
    </div>
  );
};

export default OverviewStatistics;
