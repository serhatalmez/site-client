import "@/components/LeaderBoard/components/LeaderboardEntryComponent/LeaderboardEntryComponent.scss";

import Image from "next/image";
import React from "react";

import type {
  LeaderboardEntry,
  LeaderboardRaffleEntry,
} from "@/contexts/LeaderBoardContext/types";
import { getPrizeForPosition } from "@/utils/getPrizeForPosition";

interface LeaderboardEntryComponentProps {
  entry: LeaderboardEntry | LeaderboardRaffleEntry;
  rank: number;
  isRaffle: boolean;
  prize: number;
}

const LeaderboardEntryComponent: React.FC<LeaderboardEntryComponentProps> = ({
  entry,
  rank,
  isRaffle,
  prize,
}) => {
  const priceForPosition = getPrizeForPosition(prize, rank - 1);

  return (
    <div
      className={`leaderboard-entry rank-${rank} ${isRaffle ? "raffle" : ""}`}
    >
      <div className="rank">{`#${rank}`}</div>
      <Image
        src={
          isRaffle
            ? (entry as LeaderboardRaffleEntry).user.avatar
            : (entry as LeaderboardEntry).avatar
        }
        alt={`${
          isRaffle
            ? (entry as LeaderboardRaffleEntry).user.displayName
            : (entry as LeaderboardEntry).displayName
        }'s avatar`}
        className="avatar"
        width={20}
        height={20}
      />
      <div className="user-info">
        <div className="display-name">
          {isRaffle
            ? (entry as LeaderboardRaffleEntry).user.displayName
            : (entry as LeaderboardEntry).displayName}
        </div>
        <div className="level">
          Level{" "}
          {isRaffle
            ? (entry as LeaderboardRaffleEntry).user.currentLevel.Level
            : (entry as LeaderboardEntry).currentLevel.Level}
        </div>
      </div>
      {priceForPosition > 0 && (
        <div className="prize">{priceForPosition} COINS</div>
      )}
      <div className="wager-info">
        <div className="wager-amount">
          <span className="wagered-text">
            {isRaffle ? "Tickets" : "Wagered"}
          </span>
          {!isRaffle && (
            <Image
              src="/assets/img/app/coin.svg"
              alt="Coin"
              className="coin-icon"
              width={20}
              height={20}
            />
          )}
          <span>
            {isRaffle
              ? (entry as LeaderboardRaffleEntry).tickets
              : (entry as LeaderboardEntry).totalWager?.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

export { LeaderboardEntryComponent };
