import Image from "next/image";
import React, { useEffect, useState } from "react";

import { OtherEntries } from "@/components/LeaderBoard/components/OtherEntries";
import { TopThree } from "@/components/LeaderBoard/components/TopThree";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useLeaderboardContext } from "@/contexts/LeaderBoardContext";

import { Modal } from "../Modal";
import LeaderboardTimer from "./components/LeaderBoardTimer";

const LeaderBoard = () => {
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
  } = useLeaderboardContext();

  const [showTicketInfo, setShowTicketInfo] = useState(false);

  useEffect(() => {
    fetchRegularLeaderboard();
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
      <div className="flex flex-col items-center justify-center p-8">
        <h2 className="mb-2 text-2xl font-medium text-white">
          Loading Leaderboard
        </h2>
        <p className="text-gray-400">
          Please wait while we fetch the latest data...
        </p>
      </div>
    );
  }

  return (
    <div
      className={`w-full ${isRaffle ? "bg-black/5" : ""} ${
        isTicketScreen ? "bg-black/5" : ""
      }`}
    >
      <div className="flex flex-col px-16 pb-2 pt-10">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-8">
            <div className="text-base font-normal text-white">
              {isTicketScreen
                ? "Raffle leaderboard"
                : isRaffle
                  ? "Raffle leaderboard"
                  : leaderboard
                    ? "name" in leaderboard
                      ? leaderboard.name
                      : "LEADERBOARD"
                    : "LEADERBOARD"}
            </div>
            {!isRaffle && (
              <div className="flex items-center gap-2.5 rounded p-2.5">
                <Switch
                  checked={isTicketScreen}
                  onCheckedChange={handleToggleTicketScreen}
                  className="data-[state=checked]:bg-[#F5BE39] data-[state=unchecked]:bg-gray-17"
                />
                <span className="text-sm text-[#808080]">
                  Raffle leaderboard
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center">
            <LeaderboardTimer endDate={endDate} />
            {!isRaffle && isTicketScreen && (
              <Button
                onClick={handleViewLastRaffle}
                disabled={false}
                className="rounded border border-gray-17 bg-dark-secondary px-4 py-2 text-sm font-normal hover:bg-[#1a1a1a]"
              >
                View last raffle
              </Button>
            )}
            {isRaffle && (
              <Button
                onClick={fetchRegularLeaderboard}
                className="rounded border border-gray-17 bg-dark-secondary px-4 py-2 text-sm font-normal hover:bg-[#1a1a1a]"
              >
                Go back
              </Button>
            )}
          </div>
        </div>
        {isTicketScreen ? (
          <div className="relative mt-8">
            <Image
              src="/assets/img/raffle/bk.png"
              alt="BK"
              width={454}
              height={380}
              className="mx-auto"
            />
            <div className="mt-4 flex justify-center">
              <button
                onClick={handleShowTicketInfo}
                className="rounded border border-gray-b bg-gray-secondary px-6 py-2 text-sm font-normal text-white shadow-sm hover:bg-[#1a1a1a]"
              >
                View ticket info
              </button>
            </div>

            <Modal
              isOpen={showTicketInfo}
              onClose={() => setShowTicketInfo(false)}
              title="TICKET INFO"
              className="border border-gray-17 bg-dark-secondary"
            >
              <div className="space-y-4 p-6">
                {ticketInfo ? (
                  <>
                    <div className="border-b border-gray-17 pb-4">
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-[#808080]">
                          TICKETS CLAIMED
                        </p>
                        <p className="font-bold text-white">
                          {ticketInfo.tickets}
                        </p>
                      </div>
                    </div>
                    <div className="border-b border-gray-17 pb-4">
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-[#808080]">AMOUNT WAGERED</p>
                        <div className="flex items-center">
                          <Image
                            src="/assets/img/app/coin.svg"
                            width={16}
                            height={16}
                            alt="coins"
                            className="mr-2"
                          />
                          <p className="font-bold text-[#F5BE39]">
                            {ticketInfo.amountWagered}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="border-b border-gray-17 pb-4">
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-[#808080]">
                          RAFFLE POSITION
                        </p>
                        <p className="font-bold text-white">
                          #
                          {ticketInfo.position !== null
                            ? ticketInfo.position
                            : "N/A"}
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  <p className="text-[#808080]">
                    Loading ticket information...
                  </p>
                )}
              </div>
            </Modal>
          </div>
        ) : (
          <div className="relative">
            <div className="h-36" />

            <TopThree />
            <div className="h-8" />
            <div className="flex flex-col gap-5">
              <OtherEntries />
              <div className="absolute bottom-0 left-0 h-[160px] w-full bg-gradient-to-b from-transparent from-0% via-[#080808]/20 via-25% to-[#080808]/90 to-100%" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeaderBoard;
