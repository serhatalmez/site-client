"use client";
import { Trans } from "@lingui/react/macro";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";

import { PROFILE_QUERY_KEYS } from "@/features/profile/constants";
import { getStatistics } from "@/features/profile/domain";
import type { ProfileStatsConfigInterface } from "@/features/profile/types";
import Coin from "@/icons/coin.svg";
import DepositIcon from "@/icons/deposit.svg";
import LeaderboardIcon from "@/icons/leaderboard.svg";
import RewardsIcon from "@/icons/rewards.svg";
import PrizeIcon from "@/icons/rewards_medal.svg";
import UsersIcon from "@/icons/users.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";
import { CoinDisplayer } from "@/components/coin-displayer";

const OverviewStatistics = () => {
  const { data, isFetching } = useQuery({
    queryKey: [PROFILE_QUERY_KEYS.GET_STATISTICS],
    queryFn: getStatistics,
  });

  const PROFILE_STATS_CONFIG: ProfileStatsConfigInterface[] = [
    {
      label: <Trans id="profile.stats.rewards_claimed">Rewards Claimed</Trans>,
      key: "rewardsClaimed",
      icon: RewardsIcon,
    },
    {
      label: (
        <Trans id="profile.stats.affiliate_revenue">Affiliate Revenue</Trans>
      ),
      key: "affiliateRevenue",
      icon: UsersIcon,
    },
    {
      label: <Trans id="profile.stats.total_deposited">Deposited</Trans>,
      key: "totalDeposited",
      icon: DepositIcon,
    },
    {
      label: <Trans id="profile.stats.biggest_win">Biggest Win</Trans>,
      key: "biggestWin",
      icon: PrizeIcon,
    },
    {
      label: <Trans id="profile.stats.total_play">Total Play</Trans>,
      key: "totalWagered",
      icon: LeaderboardIcon,
    },
  ];
  return (
    <div className="flex w-full flex-col gap-3">
      <span className="text-xs font-semibold text-light-4">
        <Trans id="profile.stats.title">Statistics</Trans>
      </span>
      <div className="flex min-h-20 w-full items-center justify-center">
        <div className="grid size-full grid-cols-2 gap-2 lg:grid-cols-5">
          {PROFILE_STATS_CONFIG.map((statistic, index) => (
            <div
              key={index}
              className={cn(
                "flex w-full flex-col justify-center items-center gap-4 rounded-lg bg-dark-1 p-4",
                // if its Total Wagered, it should be 2 columns in max-md
                statistic.key === "totalWagered" && "col-span-2 lg:col-span-1",
              )}
            >
              <div className="flex items-center gap-3">
                <statistic.icon className="size-3.5 text-light-4" />
                <span className="text-xs font-semibold text-light-4">
                  {statistic.label}
                </span>
              </div>
              <span className="flex items-center gap-2 font-bold text-light-1">
                {isFetching ? (
                  <Loader2 className="size-6 animate-spin rounded-full" />
                ) : (
                  <>
                    <CoinDisplayer amount={data?.data?.[statistic.key] || 0} />
                  </>
                )}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OverviewStatistics;
