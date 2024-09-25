import {
  LeaderboardEntry,
  LeaderboardRaffleEntry,
} from "@/contexts/LeaderBoardContext/types";
import React from "react";
import "@/components/LeaderBoard/components/TopThree.scss";

interface TopThreeProps {
  entries: (LeaderboardEntry | LeaderboardRaffleEntry)[];
  isRaffle: boolean;
}

const TopThree: React.FC<TopThreeProps> = ({ entries, isRaffle }) => {
  return (
    <div className={`top-three ${isRaffle ? "raffle" : ""}`}>
      {entries.map((entry) => (
        <div
          key={entry.userId}
          className={`top-entry rank-${entry.rank} ${isRaffle ? "raffle" : ""}`}
          style={{
            backgroundImage: `url("/assets/img/${isRaffle ? "raffle" : "leaderboard"}/${entry.rank}.svg")`,
          }}
        >
          {!isRaffle && (
            <div className="avatar-container">
              <div className={`avatar-border rank-${entry.rank}`}>
                <img
                  src={entry.avatar}
                  alt={`${entry.displayName}'s avatar`}
                  className="avatar-image"
                />
              </div>
            </div>
          )}
          <div className="user-info">
            <div className="display-name">
              {isRaffle
                ? (entry as LeaderboardRaffleEntry).displayName
                : entry.displayName}
            </div>
            <div className="wager-amount">
              {isRaffle ? "" : "WAGERED"}
              {!isRaffle && (
                <img
                  src="/assets/img/app/chips.svg"
                  alt="Coin"
                  className="coin-icon"
                />
              )}
              {isRaffle && (
                <img
                  src="/assets/img/raffle/tickets.svg"
                  alt="Ticket"
                  className="ticket-icon"
                />
              )}
              <span>
                {isRaffle
                  ? (entry as LeaderboardRaffleEntry).ticket
                  : (entry as LeaderboardEntry).totalWager?.toFixed(2)}
              </span>
            </div>
          </div>
          {!isRaffle && <div className="prize">1000 COINS</div>}
        </div>
      ))}
    </div>
  );
};

export default TopThree;
