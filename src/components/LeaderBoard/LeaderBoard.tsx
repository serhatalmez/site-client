import React, { useEffect, useState } from "react";
import { useLeaderboardContext } from "@/contexts/LeaderBoardContext";
import Switch from "@/components/Switch/Switch";
import {
  LeaderboardEntry,
  LeaderboardRaffleEntry,
  Leaderboard,
  LeaderboardRaffle,
  LeaderboardContextType,
} from "@/contexts/LeaderBoardContext/types";

const LeaderboardEntryComponent = ({
  entry,
  isRaffle,
}: {
  entry: LeaderboardEntry | LeaderboardRaffleEntry;
  isRaffle: boolean;
}) => (
  <div
    className={`leaderboard-entry rank-${entry.rank} ${isRaffle ? "raffle" : ""}`}
  >
    <div className="rank">{`#${entry.rank}`}</div>
    <img
      src={isRaffle ? (entry as LeaderboardRaffleEntry).avatar : entry.avatar}
      alt={`${entry.displayName}'s avatar`}
      className="avatar"
    />
    <div className="user-info">
      <div className="display-name">
        {isRaffle
          ? (entry as LeaderboardRaffleEntry).displayName
          : entry.displayName}
      </div>
    </div>
    <div className="wager-info">
      <div className="wager-amount">
        <span className="wagered-text">{isRaffle ? "Tickets" : "Wagered"}</span>
        {!isRaffle && (
          <img
            src="/assets/img/app/chips.svg"
            alt="Coin"
            className="coin-icon"
          />
        )}
        {isRaffle
          ? (entry as LeaderboardRaffleEntry).ticket
          : (entry as LeaderboardEntry).totalWager?.toFixed(2)}
      </div>
    </div>
    <div className="prize">1000 COINS</div>
  </div>
);

const TopThree = ({
  entries,
  isRaffle,
}: {
  entries: (LeaderboardEntry | LeaderboardRaffleEntry)[];
  isRaffle: boolean;
}) => {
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

function LeaderBoard() {
  const { leaderboard, loading, error, isRaffle, toggleLeaderboardType } =
    useLeaderboardContext() as LeaderboardContextType;
  const [processedLeaderboard, setProcessedLeaderboard] = useState<
    (LeaderboardEntry | LeaderboardRaffleEntry)[]
  >([]);
  const [timeLeft, setTimeLeft] = useState("00:00:00:00");
  useEffect(() => {
    if (leaderboard) {
      let entries: (LeaderboardEntry | LeaderboardRaffleEntry)[];
      if (isRaffle) {
        entries = (leaderboard as LeaderboardRaffle).entries.map(
          (entry, index) => ({
            ...entry,
            rank: index + 1,
            displayName: entry.displayName,
            avatar: entry.avatar,
          })
        );
      } else {
        entries = (leaderboard as Leaderboard).entries;
      }

      // Ensure we have at least 7 entries
      while (entries.length < 7) {
        const lastEntry = entries[entries.length - 1];
        const newEntry = {
          ...lastEntry,
          userId: `${lastEntry.userId}-${entries.length}`,
          rank: entries.length + 1,
        };
        entries.push(newEntry);
      }

      setProcessedLeaderboard(entries);
    }
  }, [leaderboard, isRaffle]);

  useEffect(() => {
    const updateTimer = () => {
      if (leaderboard?.endDate) {
        const end = new Date(leaderboard.endDate).getTime();
        const now = new Date().getTime();
        const difference = end - now;

        if (difference > 0) {
          const days = Math.floor(difference / (1000 * 60 * 60 * 24));
          const hours = Math.floor(
            (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          );
          const minutes = Math.floor(
            (difference % (1000 * 60 * 60)) / (1000 * 60)
          );
          const seconds = Math.floor((difference % (1000 * 60)) / 1000);

          setTimeLeft(
            `${days.toString().padStart(2, "0")}:${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
          );
        } else {
          setTimeLeft("00:00:00:00");
        }
      } else {
        setTimeLeft("00:00:00:00");
      }
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, [leaderboard]);

  if (loading) {
    return <div className="loading">Loading leaderboard...</div>;
  }

  if (error) {
    return <div className="error">Error loading leaderboard data: {error}</div>;
  }

  if (processedLeaderboard.length === 0) {
    return <div className="error">No leaderboard data available.</div>;
  }

  const topThree = processedLeaderboard.slice(0, 3);
  const otherEntries = processedLeaderboard.slice(3);

  return (
    <div className={`leaderboard ${isRaffle ? "raffle" : ""}`}>
      <div className="title-container">
        <div className="title-and-type">
          <div className="title">
            {isRaffle ? "RAFFLE LEADERBOARD" : "LEADERBOARD"}
          </div>
          <div className="switch-container">
            <Switch checked={isRaffle} onChange={toggleLeaderboardType} />
            <span>Raffle Leaderboard</span>
          </div>
        </div>
        <div className="end-date-timer">
          <span className="weekly-label">WEEKLY</span>
          <span className="timer">{timeLeft}</span>
        </div>
      </div>
      <TopThree entries={topThree} isRaffle={isRaffle} />
      <div className="other-entries">
        {otherEntries.map((entry) => (
          <LeaderboardEntryComponent
            key={entry.userId}
            entry={entry}
            isRaffle={isRaffle}
          />
        ))}
      </div>
    </div>
  );
}

export default LeaderBoard;
