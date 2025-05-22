"use client";
import { useQuery } from "@tanstack/react-query";

import { LoadingWrapper } from "@/components/loading-wrapper";
import { PROFILE_QUERY_KEYS } from "@/features/profile/constants";
import { getStatistics } from "@/features/profile/domain";
import type { IStatisticsResponse } from "@/features/profile/types";
import Coin from "@/icons/coin.svg";
import Deposit from "@/icons/deposit.svg";
import Statistics from "@/icons/leaderboard.svg";
import Rewards from "@/icons/rewards.svg";
import Prize from "@/icons/rewards_medal.svg";
import Users from "@/icons/users.svg";
import { commafy } from "@/utils/commafy";
interface IStatsConfig {
  label: string;
  key: keyof IStatisticsResponse;
  icon: React.ReactNode;
}

const statsConfig: IStatsConfig[] = [
  {
    label: "Rewards Claimed",
    key: "rewardsClaimed",
    icon: <Rewards />,
  },
  {
    label: "Affiliate Revenue",
    key: "affiliateRevenue",
    icon: <Users />,
  },
  {
    label: "Deposited",
    key: "totalDeposited",
    icon: <Deposit />,
  },
  {
    label: "Biggest Win",
    key: "biggestWin",
    icon: <Prize />,
  },
  {
    label: "Total Play",
    key: "totalWagered",
    icon: <Statistics />,
  },
];

const OverviewStatistics = () => {
  const { data, isFetching } = useQuery({
    queryKey: [PROFILE_QUERY_KEYS.GET_STATISTICS],
    queryFn: getStatistics,
  });

  return (
    <div className="flex w-full flex-col gap-6 rounded-lg bg-dark-2 p-6">
      <span className="text-sm font-semibold text-light-3">Statistics</span>
      <div className="flex min-h-20 w-full items-center justify-center">
        <LoadingWrapper loading={isFetching} className="relative size-full">
          {statsConfig !== null && (
            <div className="grid size-full grid-cols-2 gap-4 lg:grid-cols-5">
              {statsConfig.map((statistic, index) => (
                <div
                  key={index}
                  className="flex w-full flex-col justify-center gap-4 rounded-lg bg-dark-1 p-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-light-4">{statistic.icon}</span>
                    <span className="text-xs font-semibold text-light-4">
                      {statistic.label}
                    </span>
                  </div>
                  <span className="flex items-center gap-2 font-bold text-light-2">
                    <Coin />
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
