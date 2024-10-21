import {
  LeaderboardEntry,
  LeaderboardRaffleEntry,
} from "@/contexts/LeaderBoardContext/types";
import React from "react";
import "@/components/LeaderBoard/components/TopThree/TopThree.scss";
import Image from "next/image";
import { getPrizeForPosition } from "@/utils/getPrizeForPosition";
import { useLeaderboardContext } from "@/contexts/LeaderBoardContext";

const TopThreeNormal = () => {
  const { leaderboard } = useLeaderboardContext();

  const entries: LeaderboardEntry[] = (
    leaderboard && leaderboard.entries.length > 0
      ? [...leaderboard.entries].splice(0, 3)
      : []
  ) as LeaderboardEntry[];

  const placeholders: LeaderboardEntry[] = new Array(3 - entries.length)
    .fill(null)
    .map(() => ({
      avatar: "https://cdn.csgold.bet/assets/img/avatars/anonymous.jpg",
      currentLevel: {
        Level: 0,
        Tier: "Gladiator",
        XP: 0,
      },
      displayName: "User",
      isAnon: false,
      totalWager: 0,
      userId: Math.random().toString(),
      xp: 0,
    }));

  const filledEntries = [...entries, ...placeholders];

  return (
    <div className="top-three">
      {filledEntries.map((entry, index) => (
        <div
          key={entry.userId}
          className={`top-entry rank-${index + 1}`}
          style={{
            backgroundImage: `url("/assets/img/leaderboard/${index + 1}.svg")`,
          }}
        >
          <div className="avatar-container">
            <div className={`avatar-border rank-${index + 1}`}>
              <Image
                src={entry.avatar}
                alt={`${entry.displayName}'s avatar`}
                className="avatar-image"
                width={100}
                height={100}
              />
            </div>
          </div>
          <div className="user-info">
            <div className="display-name">{entry.displayName}</div>
            <div className="wager-amount">
              WAGERED
              <Image
                src="/assets/img/app/chips.svg"
                alt="Coin"
                className="coin-icon"
                width={20}
                height={20}
              />
              <span>{entry.totalWager?.toFixed(2)}</span>
            </div>
          </div>
          <div className="prize">{`${getPrizeForPosition(
            leaderboard?.prize ?? 20000,
            index
          )} COINS`}</div>
        </div>
      ))}
    </div>
  );
};

const TopThreeRaffle = () => {
  const { leaderboard } = useLeaderboardContext();

  const entries: LeaderboardRaffleEntry[] = (
    leaderboard && leaderboard.entries.length > 0
      ? [...leaderboard.entries].splice(0, 3)
      : []
  ) as LeaderboardRaffleEntry[];

  const placeholders: LeaderboardRaffleEntry[] = new Array(3 - entries.length)
    .fill(null)
    .map(() => ({
      user: {
        avatar: "https://cdn.csgold.bet/assets/img/avatars/anonymous.jpg",
        currentLevel: {
          Level: 0,
          Tier: "Gladiator",
          XP: 0,
        },
        displayName: "User",
        isAnon: false,
        xp: 0,
      },
      tickets: 0,
      totalWageredDuring: 0,
      userId: Math.random().toString(),
    }));

  const filledEntries = [...entries, ...placeholders];

  return (
    <div className="top-three raffle">
      {filledEntries.map((entry, index) => (
        <div
          key={entry.userId}
          className={`top-entry rank-${index + 1} raffle`}
          style={{
            backgroundImage: `url("/assets/img/raffle/${index + 1}.svg")`,
          }}
        >
          <div className="user-info">
            <div className="display-name">{entry.user.displayName}</div>
            <div className="wager-amount">
              <Image
                src="/assets/img/raffle/tickets.svg"
                alt="Ticket"
                className="ticket-icon"
                width={20}
                height={20}
              />
              <span>{entry.tickets?.toString() ?? "0"}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const TopThree = () => {
  const { isRaffle } = useLeaderboardContext();
  return isRaffle ? <TopThreeRaffle /> : <TopThreeNormal />;
};

export { TopThree };
