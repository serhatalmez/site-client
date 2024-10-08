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
    return <div className="error">No Old RaffleBoard data available.</div>;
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
            title="TICKET INFO"
            className="ticket-info-modal"
          >
            <div className="ticket-info-content">
              {ticketInfo ? (
                <>
                  <div className="ticket-info-item">
                    <div className="ticket-stat-container">
                      <p className="ticket-info-label">TICKETS CLAIMED</p>
                      <p className="ticket-info-value">{ticketInfo.tickets}</p>
                    </div>
                  </div>
                  <div className="ticket-info-item">
                    <div className="ticket-stat-container">
                      <p className="ticket-info-label">AMOUNT WAGERED</p>
                      <p className="ticket-info-value">
                        <Image
                          src={"/assets/img/app/chips.svg"}
                          width={16}
                          height={16}
                          alt="coins"
                          className="coin-icon"
                          style={{ paddingRight: "4px" }}
                        />
                        {ticketInfo.amountWagered}
                      </p>
                    </div>
                  </div>
                  <div className="ticket-info-item">
                    <div className="ticket-stat-container">
                      <p className="ticket-info-label">RAFFLE POSITION</p>
                      <p className="ticket-info-value">
                        #
                        {ticketInfo.position !== null
                          ? ticketInfo.position
                          : "N/A"}
                      </p>
                    </div>
                  </div>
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
