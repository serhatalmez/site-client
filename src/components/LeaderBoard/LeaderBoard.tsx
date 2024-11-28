import Image from "next/image";
import React, { useEffect, useState } from "react";

import { OtherEntries } from "@/components/LeaderBoard/components/OtherEntries";
import { TopThree } from "@/components/LeaderBoard/components/TopThree";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Icons } from "@/constants/icons";
import { useAppContext } from "@/contexts/AppContext";
import { useLeaderboardContext } from "@/contexts/LeaderBoardContext";

import { Modal } from "../Modal";
import LeaderboardTimer from "./components/LeaderBoardTimer";
import { motion } from "framer-motion";

const LeaderBoard = () => {
  const {
    leaderboard,
    fetchRegularLeaderboard,
    fetchRaffleBoard,
    fetchTicketInfo,
    isTicketScreen,
    toggleTicketScreen,
    ticketInfo,
    endDate,
    isRaffle,
  } = useLeaderboardContext();
  const { isMobile } = useAppContext();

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

  return (
    <div className="flex justify-center w-full">
      <div className="flex flex-col w-full px-4 pt-10 pb-2 main-padding md:px-0 lg:px-0">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-4">
              <div className="text-base font-normal text-white">
                {isTicketScreen
                  ? "Raffle Leaderboard"
                  : isRaffle
                    ? "Raffle Leaderboard"
                    : leaderboard
                      ? "name" in leaderboard
                        ? leaderboard.name
                        : "Leaderboard"
                      : "Leaderboard"}
              </div>
            </div>

            {!isRaffle && (
              <div className="flex items-center gap-2.5 rounded">
                <Switch
                  checked={isTicketScreen}
                  onCheckedChange={handleToggleTicketScreen}
                  className="data-[state=checked]:bg-gold-main data-[state=unchecked]:bg-gray-17"
                />
                <span className="text-sm text-white/50">
                  Raffle Leaderboard
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-6">
            {!isTicketScreen && !isRaffle && (
              <LeaderboardTimer endDate={endDate} />
            )}
            {isTicketScreen && (
              <Button
                onClick={handleViewLastRaffle}
                disabled={false}
                variant={"secondary"}
              >
                Raffle Rules
              </Button>
            )}

            {!isRaffle && isTicketScreen && (
              <Button
                onClick={handleViewLastRaffle}
                disabled={false}
                variant={isRaffle ? "gold" : "default"}
              >
                Raffle Prizes
              </Button>
            )}
            {isRaffle && (
              <Button
                onClick={fetchRegularLeaderboard}
                className="rounded border border-gray-b bg-dark-secondary px-6 py-2 text-sm font-normal text-white shadow-sm hover:bg-[#1a1a1a]"
              >
                Go back
              </Button>
            )}
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          key={isTicketScreen ? "raffle" : "leaderboard"}
        >
          {isTicketScreen ? (
            <div className="relative mb-8">
              <Image
                src="/assets/img/raffle/bk.png"
                alt="BK"
                width={434}
                height={534}
                className="mx-auto"
              />

              <div className="flex flex-col items-center gap-4 mt-">
                <div className="relative inline-block">
                  <Button onClick={handleShowTicketInfo}>Raffle Info</Button>
                  <div className="absolute z-10 -right-8 -top-6">
                    <Icons.Tickets className="w-16 h-11" />
                  </div>
                </div>
                <LeaderboardTimer endDate={endDate} variant="boxed" />
              </div>

              <Modal
                isOpen={showTicketInfo}
                onClose={() => setShowTicketInfo(false)}
                title="Ticket Info"
                className="border border-gray-17 bg-dark-secondary"
              >
                <div className="p-4 space-y-4">
                  {ticketInfo ? (
                    <>
                      <div className="pb-4 border-b border-gray-17">
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-white/50">Ticket Claimed</p>
                          <p className="font-bold text-white">
                            {ticketInfo.tickets}
                          </p>
                        </div>
                      </div>
                      <div className="pb-4 border-b border-gray-17">
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-white/50">Amount Wagered</p>
                          <div className="flex items-center">
                            <Icons.Coin className="mr-1 size-5" />
                            <p className="font-bold text-gold-main">
                              {ticketInfo.amountWagered}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="pb-4 border-b border-gray-17">
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-white/50">Raffle Positon</p>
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
                    <p className="text-white/50">Loading ticket information...</p>
                  )}
                </div>
              </Modal>
            </div>
          ) : (
            <div className="relative">
              {!isMobile && (
                <>
                  <div className="h-36" />
                  <TopThree />
                </>
              )}

              <div className="h-8" />
              <div className="flex flex-col gap-5">
                <OtherEntries />
                <div className="absolute bottom-0 left-0 h-[160px] w-full bg-gradient-to-b from-transparent from-0% via-[rgba(10,10,10,0.2)] via-25% to-[rgba(10,10,10,0.9)] to-100%" />
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default LeaderBoard;
