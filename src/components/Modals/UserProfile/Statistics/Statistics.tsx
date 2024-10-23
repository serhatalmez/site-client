import React from "react";
import Image from "next/image";

import { useProfileContext } from "@/contexts/ProfileContext";

import "@/components/Modals/UserProfile/Statistics/Statistics.scss";

interface StatisticsProps {
  currentRankname: string;
}

const Statistics: React.FC<StatisticsProps> = ({ currentRankname }) => {
  const { cashierTransactions, gameTransactions, loading, error } =
    useProfileContext();

  if (loading) return <div>Loading statistics...</div>;
  if (error) return <div>Error: {error}</div>;

  // Calculate total deposited (sum of outgoing cashier transactions)
  const totalDeposited = cashierTransactions
    .filter(
      (transaction) =>
        transaction.way === "OUTGOING" && transaction.type === "DEPOSIT"
    )
    .reduce((sum, transaction) => sum + (transaction.amount ?? 0), 0);

  // Find biggest win (max amount from incoming game transactions)
  const biggestWin = Math.max(
    ...gameTransactions
      .filter((transaction) => transaction.way === "INCOMING")
      .map((transaction) => transaction.amount)
  );

  // Calculate total wagered (sum of outgoing game transactions)
  const totalWagered = gameTransactions
    .filter((transaction) => transaction.way === "OUTGOING")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  // Placeholder values for rewards claimed and affiliate revenue
  const rewardsClaimed = cashierTransactions
    .filter(
      (transaction) =>
        transaction.way === "INCOMING" && transaction.type === "BONUS"
    )
    .reduce((sum, transaction) => sum + (transaction.amount ?? 0), 0);
  const affiliateClaims = cashierTransactions
    .filter(
      (transaction) =>
        transaction.way === "INCOMING" && transaction.type === "AFFILIATE_CLAIM"
    )
    .reduce((sum, transaction) => sum + (transaction.amount ?? 0), 0);
  const affiliateRevenue = cashierTransactions
    .filter(
      (transaction) =>
        transaction.way === "INCOMING" && transaction.type === "AFFILIATE"
    )
    .reduce((sum, transaction) => sum + (transaction.amount ?? 0), 0);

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
            {rewardsClaimed.toFixed(2)}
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
            {affiliateRevenue.toFixed(2)}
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
            {totalDeposited.toFixed(2)}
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
            {biggestWin.toFixed(2)}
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
            {totalWagered.toFixed(2)}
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
            {affiliateClaims.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

export { Statistics };
