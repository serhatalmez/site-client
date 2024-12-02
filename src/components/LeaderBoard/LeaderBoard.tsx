import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";

import { OtherEntries } from "@/components/LeaderBoard/components/OtherEntries";
import { TopThree } from "@/components/LeaderBoard/components/TopThree";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Icons } from "@/constants/icons";
import { useAppContext } from "@/contexts/AppContext";
import { useLeaderboardContext } from "@/contexts/LeaderBoardContext";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

import { Modal } from "../Modal";
import LeaderboardTimer from "./components/LeaderBoardTimer";

const LeaderBoard = () => {
  const {
    leaderboard,
    fetchRegularLeaderboard,
    fetchRaffleBoard,
    fetchTicketInfo,
    isTicketScreen,
    toggleTicketScreen,
    ticketInfo,
    leaderboardEndDate,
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
  const { toggleModal } = useModalContext();

  return (
    <div className="flex w-full justify-center">
      <div className="main-padding flex w-full flex-col pb-2 pt-8">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              {isRaffle && (
                <Button
                  onClick={fetchRegularLeaderboard}
                  size="sm-icon"
                  variant={"secondary"}
                >
                  <ArrowLeft className="size-4" />
                </Button>
              )}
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
              {isRaffle && (
                <Button
                  onClick={fetchRegularLeaderboard}
                  variant={"secondary"}
                  className="h-8"
                >
                  <ArrowLeft className="size-4 md:size-5" />
                  Go Back
                </Button>
              )}
            </div>

            {!isRaffle && (
              <div className="flex items-center gap-2 rounded">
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

          <div className="flex items-center gap-2">
            {!isTicketScreen && !isRaffle && (
              <>
                <LeaderboardTimer endDate={leaderboardEndDate} />
                <Button
                  onClick={() =>
                    toggleModal(EModalType.LEADERBOARD_RULES, "open")
                  }
                  disabled={false}
                  variant={"secondary"}
                  className="size-8"
                >
                  <Icons.Info className="size-4" />
                </Button>
              </>
            )}

            {!isRaffle && isTicketScreen && (
              <>
                <Button
                  onClick={handleViewLastRaffle}
                  disabled={false}
                  variant={isRaffle ? "gold" : "default"}
                  className="h-7"
                >
                  Raffle Prizes
                </Button>
                <Button
                  onClick={() => toggleModal(EModalType.RAFFLE_RULES, "open")}
                  disabled={false}
                  variant={"secondary"}
                  className="size-8"
                >
                  <Icons.Info className="size-4" />
                </Button>
              </>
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
                src="/assets/v2/artworks/ticket_case.png"
                alt="BK"
                width={434}
                height={534}
                className="mx-auto"
              />

              <div className="mt- flex flex-col items-center gap-4">
                <div className="relative inline-block">
                  <Button onClick={handleShowTicketInfo}>Raffle Info</Button>
                  <div className="absolute -right-4 -top-3 z-10">
                    <Icons.snowball className="size-6" />
                  </div>
                </div>
                <LeaderboardTimer
                  endDate={leaderboardEndDate}
                  variant="boxed"
                />
              </div>

              <Modal
                isOpen={showTicketInfo}
                onClose={() => setShowTicketInfo(false)}
                title="Snowballs Info"
                className="border border-gray-17 bg-dark-secondary"
              >
                <div className="space-y-4 p-4">
                  {ticketInfo ? (
                    <>
                      <div className="border-b border-gray-17 pb-4">
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-white/50">
                            Snowballs Claimed
                          </p>
                          <p className="flex items-center gap-2 font-bold text-white">
                            <Icons.snowball /> {ticketInfo.tickets}
                          </p>
                        </div>
                      </div>
                      <div className="border-b border-gray-17 pb-4">
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-white/50">
                            Amount Wagered
                          </p>
                          <div className="flex items-center">
                            <Icons.Coin className="mr-1 size-5" />
                            <p className="font-bold text-gold-main">
                              {ticketInfo.amountWagered}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="pb-4">
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-white/50">
                            Raffle Position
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
                    <p className="text-white/50">
                      Loading ticket information...
                    </p>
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

export { LeaderBoard };
