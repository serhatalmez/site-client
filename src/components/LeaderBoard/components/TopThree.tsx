import {
  LeaderboardEntry,
  LeaderboardRaffleEntry,
  Leaderboard,
  LeaderboardRaffle,
} from "@/contexts/LeaderBoardContext/types";
import React from "react";
import "@/components/LeaderBoard/components/TopThree.scss";
import Image from "next/image";
import { getPrizeForPosition } from "@/utils/getPrizeForPosition";
import { useLeaderboardContext } from "@/contexts/LeaderBoardContext";

const TopThree = () => {
  const { leaderboard, isRaffle } = useLeaderboardContext();

  if (!leaderboard) {
    return null;
  }

  return (
    <div className={`top-three ${isRaffle ? "raffle" : ""}`}>
      {leaderboard.entries.map((entry, index) => (
        <div
          key={entry.userId}
          className={`top-entry rank-${index + 1} ${isRaffle ? "raffle" : ""}`}
          style={{
            backgroundImage: `url("/assets/img/${
              isRaffle ? "raffle" : "leaderboard"
            }/${index + 1}.svg")`,
          }}
        >
          {!isRaffle && (
            <div className="avatar-container">
              <div className={`avatar-border rank-${index + 1}`}>
                <Image
                  src={(entry as LeaderboardEntry).avatar}
                  alt={`${(entry as LeaderboardEntry).displayName}'s avatar`}
                  className="avatar-image"
                  width={100}
                  height={100}
                />
              </div>
            </div>
          )}
          <div className="user-info">
            <div className="display-name">
              {isRaffle
                ? (entry as LeaderboardRaffleEntry).user.displayName
                : (entry as LeaderboardEntry).displayName}
            </div>
            <div className="wager-amount">
              {isRaffle ? "" : "WAGERED"}
              {!isRaffle && (
                <Image
                  src="/assets/img/app/chips.svg"
                  alt="Coin"
                  className="coin-icon"
                  width={20}
                  height={20}
                />
              )}
              {isRaffle && (
                <Image
                  src="/assets/img/raffle/tickets.svg"
                  alt="Ticket"
                  className="ticket-icon"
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
          {!isRaffle && (
            <div className="prize">{`${getPrizeForPosition(
              leaderboard.prize,
              index
            )} COINS`}</div>
          )}
        </div>
      ))}
    </div>
  );
};

export default TopThree;
