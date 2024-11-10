import React from "react";

import { useProfileContext } from "@/contexts/ProfileContext";
import { Icons } from "@/constants/icons";
import { commafy } from "@/utils/commafy";

interface StatisticsProps {
  currentRankname: string;
}

const Statistics: React.FC<StatisticsProps> = ({ currentRankname }) => {
  const { statistics, loading, error } = useProfileContext();

  if (loading) return <div>Loading statistics...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="flex w-full flex-col items-center px-4">
      <div className="mb-4 flex w-full flex-col flex-wrap justify-center gap-4 md:flex-row">
        <div className="flex w-full flex-col items-center justify-center rounded-md border border-gray-b bg-gray-secondary px-6 py-4 md:w-auto">
          <span className="text-sm font-light text-white/50">
            Rewards Claimed
          </span>
          <span className="flex items-center gap-1 text-lg font-semibold">
            <Icons.Coin />
            {commafy(statistics.rewardsClaimed)}
          </span>
        </div>

        <div className="flex w-full flex-col items-center justify-center rounded-md border border-gray-b bg-gray-secondary px-8 py-4 md:w-auto">
          <span className="text-sm font-light text-white/50">XP Rank</span>
          <span className="flex items-center gap-1 text-lg font-semibold text-gold-main">
            {currentRankname}
          </span>
        </div>

        <div className="flex w-full flex-col items-center justify-center rounded-md border border-gray-b bg-gray-secondary px-6 py-4 md:w-auto">
          <span className="text-sm font-light text-white/50">
            Affiliate Revenue
          </span>
          <span className="flex items-center gap-1 text-lg font-semibold">
            <Icons.Coin />
            {commafy(statistics.affiliateRevenue)}
          </span>
        </div>
      </div>
      <div className="flex w-full flex-col flex-wrap justify-center gap-4 md:flex-row">
        <div className="flex w-full flex-col items-center justify-center rounded-md border border-gray-b bg-gray-secondary px-6 py-4 md:w-auto">
          <span className="text-sm font-light text-white/50">Deposited</span>
          <span className="flex items-center gap-1 text-lg font-semibold">
            <Icons.Coin />
            {commafy(statistics.totalDeposited)}
          </span>
        </div>
        <div className="flex w-full flex-col items-center justify-center rounded-md border border-gray-b bg-gray-secondary px-6 py-4 md:w-auto">
          <span className="text-sm font-light text-white/50">Biggest Win</span>
          <span className="flex items-center gap-1 text-lg font-semibold">
            <Icons.Coin />
            {commafy(statistics.biggestWin)}
          </span>
        </div>
        <div className="flex w-full flex-col items-center justify-center rounded-md border border-gray-b bg-gray-secondary px-6 py-4 md:w-auto">
          <span className="text-sm font-light text-white/50">Wagered</span>
          <span className="flex items-center gap-1 text-lg font-semibold">
            <Icons.Coin />
            {commafy(statistics.totalWagered)}
          </span>
        </div>
        <div className="flex w-full flex-col items-center justify-center rounded-md border border-gray-b bg-gray-secondary px-6 py-4 md:w-auto">
          <span className="text-sm font-light text-white/50">
            Affiliate Claims
          </span>
          <span className="flex items-center gap-1 text-lg font-semibold">
            <Icons.Coin />
            {commafy(statistics.affiliateClaims)}
          </span>
        </div>
      </div>
    </div>
  );
};

export { Statistics };
