import React, { useEffect, useState } from "react";
import { useLeaderboardContext } from "@/contexts/LeaderBoardContext";

const LeaderboardEntry = ({ entry }: { entry: any }) => (
  <div className={`leaderboard-entry rank-${entry.rank}`}>
    <div className="rank">{`#${entry.rank}`}</div>
    <img
      src={entry.avatar}
      alt={`${entry.displayName}'s avatar`}
      className="avatar"
    />
    <div className="user-info">
      <div className="display-name">{entry.displayName}</div>
    </div>
    <div className="wager-info">
      <div className="wager-amount">
        <span className="wagered-text">Wagered</span>
        <img src="/assets/img/app/chips.svg" alt="Coin" className="coin-icon" />
        <span>{entry.totalWager.toFixed(2)}</span>
      </div>
    </div>
    <div className="prize">1000 COINS</div>
  </div>
);

const TopThree = ({ entries }: { entries: any[] }) => {
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const avatarSize = windowWidth < 640 ? 100 : 115;
  const topThree = entries.slice(0, 3).sort((a, b) => a.rank - b.rank);

  return (
    <div className="top-three">
      {entries.map((entry) => (
        <div
          key={entry.userId}
          className={`top-entry rank-${entry.rank}`}
          style={{
            backgroundImage: `url("/assets/img/leaderboard/${entry.rank}.svg")`,
          }}
        >
          <div
            className="avatar-container"
            style={{
              width: `${avatarSize}px`,
              height: `${avatarSize}px`,
            }}
          >
            <div className={`avatar-border rank-${entry.rank}`}>
              <img
                src={entry.avatar}
                alt={`${entry.displayName}'s avatar`}
                className="avatar-image"
              />
            </div>
          </div>
          <div className="user-info">
            <div className="display-name">{entry.displayName}</div>
            <div className="display-level">{entry.level}</div>
            <div className="wager-amount">
              WAGERED
              <img
                src="/assets/img/app/chips.svg"
                alt="Coin"
                className="coin-icon"
              />
              <span>{entry.totalWager.toFixed(2)}</span>
            </div>
          </div>
          <div className="prize"> 1000 COINS</div>
        </div>
      ))}
    </div>
  );
};

function LeaderBoard() {
  const { leaderboard, loading, error } = useLeaderboardContext();
  const [processedLeaderboard, setProcessedLeaderboard] = useState<any>(null);

  useEffect(() => {
    if (leaderboard && leaderboard.entries && leaderboard.entries.length > 0) {
      const entries = [...leaderboard.entries];
      while (entries.length < 7) {
        const lastEntry = entries[entries.length - 1];
        const newEntry = {
          ...lastEntry,
          userId: `${lastEntry.userId}-${entries.length}`,
          rank: entries.length + 1,
        };
        entries.push(newEntry);
      }
      setProcessedLeaderboard({ entries });
    } else {
      setProcessedLeaderboard(null);
    }
  }, [leaderboard]);

  if (loading) return <div className="loading">Loading leaderboard...</div>;

  if (error || !processedLeaderboard) {
    return <div className="error">Error loading leaderboard data.</div>;
  }

  const topThree = processedLeaderboard.entries.slice(0, 3);
  const otherEntries = processedLeaderboard.entries.slice(3);

  return (
    <div className="leaderboard">
      <div className="tittle">LEADERBOARD</div>
      <TopThree entries={topThree} />
      <div className="other-entries">
        {otherEntries.map((entry: any) => (
          <LeaderboardEntry key={entry.userId} entry={entry} />
        ))}
      </div>
    </div>
  );
}

export default LeaderBoard;
