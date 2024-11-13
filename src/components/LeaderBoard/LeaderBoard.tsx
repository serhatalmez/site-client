"use client";

import React, { useEffect, useState } from "react";
import { useLeaderboardContext } from "@/contexts/LeaderBoardContext";
import { TopThree } from "@/components/LeaderBoard/components/TopThree";
import { Switch } from "@/components/Switch";

import {
  Leaderboard,
  LeaderboardContextType,
} from "@/contexts/LeaderBoardContext/types";
import LeaderboardTimer from "./components/LeaderBoardTimer";
import Image from "next/image";
import { Modal } from "@/components/Modal";
import { Button } from "@/components/Button";
import { OtherEntries } from "@/components/LeaderBoard/components/OtherEntries";

import "@/components/LeaderBoard/LeaderBoard.scss";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

export default function LeaderBoard() {
  const {
    leaderboard,
    loading,
    fetchRegularLeaderboard,
    fetchRaffleBoard,
    fetchTicketInfo,
    isTicketScreen,
    toggleTicketScreen,
    ticketInfo,
    endDate,
    isRaffle,
  } = useLeaderboardContext() as LeaderboardContextType;

  const { toggleModal } = useModalContext();

  const [showTicketInfo, setShowTicketInfo] = useState(false);

  useEffect(() => {
    fetchRegularLeaderboard();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleShowTicketInfo = () => {
    fetchTicketInfo();

    setShowTicketInfo(true);
  };

  const handleToggleTicketScreen = () => {
    toggleTicketScreen();
    setShowTicketInfo(false);
  };

  const handleViewLastRaffle = () => {
    fetchRaffleBoard();

    if (isTicketScreen) toggleTicketScreen();
  };

  if (loading) {
    return (
      <div className="loading">
        <h2 className="title">Loading Leaderboard</h2>
        <p className="info">Please wait while we fetch the latest data...</p>
      </div>
    );
  }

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
              : leaderboard
              ? (leaderboard as Leaderboard).name.toUpperCase()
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
          <Button
            onClick={() =>
              toggleModal(EModalType.INFO, "open", {
                title: "Leaderboard Rules",
                message:
                  "Plinko wagers from the EASY and MEDIUM modes will not count for this leaderboard.",
              })
            }
          >
            <Image
              src="/assets/img/app/info.svg"
              width={20}
              height={20}
              alt="info"
            />
          </Button>
          <LeaderboardTimer endDate={endDate} />
          {/* {!isRaffle && isTicketScreen && (
            <Button onClick={handleViewLastRaffle} disabled={false}>
              VIEW LAST RAFFLE
            </Button>
          )} */}
          {isRaffle && (
            <Button onClick={fetchRegularLeaderboard}>GO BACK</Button>
          )}
        </div>
      </div>
      {isTicketScreen ? (
        <div>
          <Image
            src="/assets/img/raffle/bk.png"
            alt="BK"
            width={454}
            height={380}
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
                          className="coin-icon mr-2"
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
        <div>
          <TopThree />

          <div className="other-entries">
            <OtherEntries />
          </div>
        </div>
      )}
    </div>
  );
}
