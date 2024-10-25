import React from "react";
import Image from "next/image";

import { useProfileContext } from "@/contexts/ProfileContext";

import "@/components/Modals/UserProfile/Statistics/Statistics.scss";

interface StatisticsProps {
  currentRankname: string;
}

const Statistics: React.FC<StatisticsProps> = ({ currentRankname }) => {
  const { statistics, loading, error } = useProfileContext();

  if (loading) return <div>Loading statistics...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="statistics-content">
      <div className="stats-grid">
        <div className="stat-item">
          <span className="stat-label">Rewards Claimed</span>
          <span className="stat-value">
            <Image
              width={14}
              height={14}
              src="/assets/img/app/chips.svg"
              alt="Chips"
            />{" "}
            {statistics.rewardsClaimed.toFixed(2)}
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">XP Rank</span>
          <span className="stat-value xp-rank">{currentRankname}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Affiliate Revenue</span>
          <span className="stat-value">
            <Image
              width={14}
              height={14}
              src="/assets/img/app/chips.svg"
              alt="Chips"
            />{" "}
            {statistics.affiliateRevenue.toFixed(2)}
          </span>
        </div>
      </div>
      <div className="stats-row">
        <div className="stat-item">
          <span className="stat-label">Deposited</span>
          <span className="stat-value">
            <Image
              width={14}
              height={14}
              src="/assets/img/app/chips.svg"
              alt="Chips"
            />{" "}
            {statistics.totalDeposited.toFixed(2)}
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Biggest Win</span>
          <span className="stat-value">
            <Image
              width={14}
              height={14}
              src="/assets/img/app/chips.svg"
              alt="Chips"
            />{" "}
            {statistics.biggestWin.toFixed(2)}
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Wagered</span>
          <span className="stat-value">
            <Image
              width={14}
              height={14}
              src="/assets/img/app/chips.svg"
              alt="Chips"
            />{" "}
            {statistics.totalWagered.toFixed(2)}
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Affiliate Claims</span>
          <span className="stat-value">
            <Image
              width={14}
              height={14}
              src="/assets/img/app/chips.svg"
              alt="Chips"
            />{" "}
            {statistics.affiliateClaims.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

export { Statistics };
