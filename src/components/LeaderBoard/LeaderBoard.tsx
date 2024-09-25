"use client";

import React, { useEffect, useState } from "react";
import { useLeaderboardContext } from "@/contexts/LeaderBoardContext";
import Switch from "@/components/Switch/Switch";
import LeaderboardEntryComponent from "./components/LeaderboardEntryComponent";
import TopThree from "./components/TopThree";
import {
  LeaderboardContextType,
  LeaderboardEntry,
  LeaderboardRaffleEntry,
} from "@/contexts/LeaderBoardContext/types";
import LeaderboardTimer from "./components/LeaderBoardTimer";
import Image from "next/image";
import { Modal } from "@/components/Modal";
import "@/components/LeaderBoard/LeaderBoard.scss";

export default function LeaderBoard() {
  const {
    leaderboard,
    loading,
    error,
    fetchRegularLeaderboard,
    fetchRaffleBoard,
    fetchTicketInfo,
    isTicketScreen,
    toggleTicketScreen,
    ticketInfo,
    endDate,
    isRaffle,
  } = useLeaderboardContext() as LeaderboardContextType;

  const [processedLeaderboard, setProcessedLeaderboard] = useState<
    (LeaderboardEntry | LeaderboardRaffleEntry)[]
  >([]);
  const [showTicketInfo, setShowTicketInfo] = useState(false);

  useEffect(() => {
    fetchRegularLeaderboard();
  }, [fetchRegularLeaderboard]);

  useEffect(() => {
    if (leaderboard) {
      let entries = isRaffle
        ? leaderboard.entries.map((entry, index) => ({
            ...entry,
            rank: index + 1,
          }))
        : leaderboard.entries;

      entries.forEach((entry, index) => (entry.rank = index + 1));

      while (entries.length < 7) {
        const lastEntry = entries[entries.length - 1];
        entries.push({
          ...lastEntry,
          userId: `${lastEntry.userId}-${entries.length}`,
          rank: entries.length + 1,
        });
      }

      setProcessedLeaderboard(entries);
    }
  }, [leaderboard, isRaffle]);

  const handleShowTicketInfo = () => {
    fetchTicketInfo();
    setShowTicketInfo(true);
  };

  const handleToggleTicketScreen = () => {
    if (!isTicketScreen) {
      fetchTicketInfo();
    }
    toggleTicketScreen();
    setShowTicketInfo(false);
  };

  const handleViewLastRaffle = () => {
    fetchRaffleBoard();
    if (isTicketScreen) toggleTicketScreen();
  };

  if (loading) return <div className="loading">Loading leaderboard...</div>;
  if (error)
    return <div className="error">Error loading leaderboard data: {error}</div>;
  if (processedLeaderboard.length === 0 && !isTicketScreen)
    return <div className="error">No leaderboard data available.</div>;

  const topThree = processedLeaderboard.slice(0, 3);
  const otherEntries = processedLeaderboard.slice(3);

  return (
    <div
      className={`leaderboard ${isRaffle ? "raffle" : ""} ${
        isTicketScreen ? "ticket-screen" : ""
      }`}
    >
      <div className="title-container">
        <div className="title-and-type">
          <div className="title">
            {isTicketScreen
              ? "RAFFLE LEADERBOARD"
              : isRaffle
                ? "RAFFLE LEADERBOARD"
                : "LEADERBOARD"}
          </div>
          {!isRaffle && (
            <div className="switch-container">
              <Switch
                checked={isTicketScreen}
                onChange={handleToggleTicketScreen}
              />
              <span>RAFFLE LEADERBOARD</span>
            </div>
          )}
        </div>
        <div className="timer-and-last-raffle">
          <LeaderboardTimer endDate={endDate} />
          {!isRaffle && isTicketScreen && (
            <button
              className="view-last-raffle custom-button"
              onClick={handleViewLastRaffle}
            >
              {"VIEW LAST RAFFLE"}
            </button>
          )}
          {isRaffle && (
            <button className="custom-button" onClick={fetchRegularLeaderboard}>
              GO BACK
            </button>
          )}
        </div>
      </div>
      {isTicketScreen ? (
        <div>
          <Image
            src="/assets/img/raffle/bk.png"
            alt="BK"
            width={434}
            height={534}
            className="bk-box"
          />
          <div className="ticket-info-container">
            <button className="view-ticket-info" onClick={handleShowTicketInfo}>
              VIEW TICKET INFO
            </button>
          </div>
          <Modal
            isOpen={showTicketInfo}
            onClose={() => setShowTicketInfo(false)}
            title="Your Ticket Information"
          >
            <div className="ticket-info">
              {ticketInfo ? (
                <>
                  <p>Tickets: {ticketInfo.tickets}</p>
                  <p>Amount Wagered: {ticketInfo.amountWagered}</p>
                  <p>
                    Position:{" "}
                    {ticketInfo.position !== null ? ticketInfo.position : "N/A"}
                  </p>
                </>
              ) : (
                <p>Loading ticket information...</p>
              )}
            </div>
          </Modal>
        </div>
      ) : (
        <>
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
        </>
      )}
    </div>
  );
}
