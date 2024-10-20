import {
  LeaderboardEntry,
  LeaderboardRaffleEntry,
} from "@/contexts/LeaderBoardContext/types";
import React from "react";
import "@/components/LeaderBoard/components/LeaderboardEntryComponent.scss";
import Image from "next/image";

interface LeaderboardEntryComponentProps {
  entry: LeaderboardEntry | LeaderboardRaffleEntry;
  rank: number;
  isRaffle: boolean;
}

const LeaderboardEntryComponent: React.FC<LeaderboardEntryComponentProps> = ({
  entry,
  rank,
  isRaffle,
}) => (
  <div className={`leaderboard-entry rank-${rank} ${isRaffle ? "raffle" : ""}`}>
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
    <div className="wager-info">
      <div className="wager-amount">
        <span className="wagered-text">{isRaffle ? "Tickets" : "Wagered"}</span>
        {!isRaffle && (
          <Image
            src="/assets/img/app/chips.svg"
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
    <div className="prize">1000 COINS</div>
  </div>
);

export default LeaderboardEntryComponent;
