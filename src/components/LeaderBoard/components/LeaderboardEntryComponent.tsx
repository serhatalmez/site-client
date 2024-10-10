import {
  LeaderboardEntry,
  LeaderboardRaffleEntry,
} from "@/contexts/LeaderBoardContext/types";
import React from "react";
import "@/components/LeaderBoard/components/LeaderboardEntryComponent.scss";
import Image from "next/image";

interface LeaderboardEntryComponentProps {
  entry: LeaderboardEntry | LeaderboardRaffleEntry;
  isRaffle: boolean;
}

const LeaderboardEntryComponent: React.FC<LeaderboardEntryComponentProps> = ({
  entry,
  isRaffle,
}) => (
  <div
    className={`leaderboard-entry rank-${entry.rank} ${isRaffle ? "raffle" : ""}`}
  >
    <div className="rank">{`#${entry.rank}`}</div>
    <Image
      src={isRaffle ? (entry as LeaderboardRaffleEntry).avatar : entry.avatar}
      alt={`${entry.displayName}'s avatar`}
      className="avatar"
      width={20}
      height={20}
    />
    <div className="user-info">
      <div className="display-name">
        {isRaffle
          ? (entry as LeaderboardRaffleEntry).displayName
          : entry.displayName}
      </div>
      <div className="level">Level {entry.rank}</div>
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
            ? (entry as LeaderboardRaffleEntry).ticket
            : (entry as LeaderboardEntry).totalWager?.toFixed(2)}
        </span>
      </div>
    </div>
    <div className="prize">1000 COINS</div>
  </div>
);

export default LeaderboardEntryComponent;
