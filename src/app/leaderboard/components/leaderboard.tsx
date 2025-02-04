"use client";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { OtherEntries } from "@/app/leaderboard/components/other-entries";
import { TopThree } from "@/app/leaderboard/components/top-three";
import { Modal } from "@/components/modal";
import { Tabs } from "@/components/tabs";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import type { TicketInfo } from "@/contexts/LeaderBoardContext/types";
// import { useLeaderboardContext } from "@/contexts/LeaderBoardContext";
import { useAppStore } from "@/features/app/store";
import {
  getLastRaffleBoard,
  getLeaderboard,
  getTicketInfo,
} from "@/features/leaderboard/domain";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

import LeaderboardTimer from "./leaderboard-timer";

const RaffleBoard = () => {
  const { fetchRegularLeaderboard } = useLeaderboardContext();

  useEffect(() => {
    fetchRegularLeaderboard();
  }, []);

  return (
    <div className="flex w-full flex-col">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        key={"leaderboard"}
      >
        <div className="relative">
          <div className="flex flex-col gap-5">
            <OtherEntries isRaffle={true} />
            <div className="absolute bottom-0 left-0 h-[160px] w-full bg-fade-to-background" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const LeaderBoard = () => {
  // const {
  //   leaderboard,
  //   fetchRegularLeaderboard,
  //   fetchRaffleBoard,
  //   fetchTicketInfo,
  //   isTicketScreen,
  //   toggleTicketScreen,
  //   ticketInfo,
  //   leaderboardEndDate,
  //   raffleEndDate,
  //   isRaffle,
  // } = useLeaderboardContext();
  const { leaderboard, isRaffle, loading } = useLeaderboardStore();
  const [ticketInfo, setTicketInfo] = useState<TicketInfo | null>(null);
  const [leaderboardEndDate, setLeaderboardEndDate] = useState("");
  const [isTicketScreen, setIsTicketScreen] = useState(false);
  const [raffleEndDate, setRaffleEndDate] = useState("");

  // const fetchRegularLeaderboard = async () => {
  //   useLeaderboardStore.setState({ loading: true });

  //   try {
  //     const response = await getLeaderboard();

  //     if (response.success) {
  //       useLeaderboardStore.setState({ leaderboard: response.data });
  //       setLeaderboardEndDate(response.data.endDate);
  //     } else {
  //       useLeaderboardStore.setState({ leaderboard: null });
  //     }
  //   } finally {
  //     useLeaderboardStore.setState({ loading: false, isRaffle: false });
  //   }
  // };

  const [showTicketInfo, setShowTicketInfo] = useState(false);

  const { data: regularLeaderboard, refetch: refetchRegular } = useQuery({
    queryKey: ["GET_LEADERBOARD"],
    queryFn: getLeaderboard,
    enabled: false,
  });

  const { data: raffleBoard, refetch: refetchRaffle } = useQuery({
    queryKey: ["GET_LAST_RAFFLE_BOARD"],
    queryFn: getLastRaffleBoard,
    enabled: isTicketScreen,
  });

  useEffect(() => {
    if (!regularLeaderboard) return;
    useLeaderboardStore.setState({
      leaderboard: regularLeaderboard.data,
      loading: false,
    });
    setLeaderboardEndDate(regularLeaderboard.data.endDate);
  }, [regularLeaderboard]);

  const { data: ticketInfoData, refetch: refetchTicketInfo } = useQuery({
    queryKey: ["GET_TICKET_INFO"],
    queryFn: getTicketInfo,
    enabled: false,
  });

  useEffect(() => {
    if (isTicketScreen) {
      refetchRaffle();
      refetchTicketInfo();
    } else {
      refetchRegular();
    }
  }, [isTicketScreen]);

  useEffect(() => {
    if (!ticketInfoData) return;
    setTicketInfo(ticketInfoData.data as TicketInfo);
    setRaffleEndDate(ticketInfoData.data.endDate);
  }, [ticketInfoData]);

  const handleShowTicketInfo = () => {
    setShowTicketInfo(true);
  };

  const toggleTicketScreen = () => {
    setIsTicketScreen((prev) => !prev);
  };

  const handleViewLastRaffle = () => {
    // fetchRaffleBoard();
    // if (isTicketScreen) toggleTicketScreen();
  };

  const { isMobile, me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  return (
    <div className="flex w-full flex-col">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        key={"raffle"}
      >
        <div className="relative mt-32">
          <Image
            src="https://cdn.csgold.bet/assets/v2/artworks/ticket-case-v2.png"
            alt="BK"
            width={434}
            height={534}
            className="mx-auto"
          />

          <div className="flex flex-col items-center gap-4">
            <div className="relative inline-block">
              <Button onClick={handleShowTicketInfo} disabled={!me} size={"md"}>
                Raffle Info
              </Button>
              <div className="absolute -right-4 -top-3 z-10"></div>
            </div>
            <LeaderboardTimer endDate={raffleEndDate} variant="boxed" />
          </div>

          <Modal
            isOpen={showTicketInfo}
            onClose={() => setShowTicketInfo(false)}
            title="Ticket Info"
            className="border border-gray-secondary bg-dark-secondary"
          >
            <div className="space-y-4 p-4">
              {ticketInfo ? (
                <>
                  <div className="border-b border-gray-b pb-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-white/50">Tickets Claimed</p>
                      <p className="flex items-center gap-2 font-bold text-white">
                        {ticketInfo.tickets}
                      </p>
                    </div>
                  </div>
                  <div className="border-b border-gray-b pb-4">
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
                  <div className="pb-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-white/50">Raffle Position</p>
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
      </motion.div>
    </div>
  );
};

const LeaderBoardWrapper = () => {
  const { leaderboardEndDate, raffleEndDate } = useLeaderboardContext();
  const [activeTab, setActiveTab] = useState(0);

  const rulesModal = useModal(EModalType.INFO_MODAL);
  return (
    <div className="flex w-full justify-center">
      <div className="main-padding flex w-full flex-col pb-2">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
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
                  // onClick={fetchRegularLeaderboard}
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
                  onCheckedChange={toggleTicketScreen}
                  className="data-[state=checked]:bg-gold-main data-[state=unchecked]:bg-gray-b"
                />
                <span className="text-sm text-white/50">
                  Raffle Leaderboard
                </span>
              </div>
            )}
          </div>
          <div className="flex h-12 items-center gap-2">
            <LeaderboardTimer
              endDate={activeTab === 0 ? leaderboardEndDate : raffleEndDate}
            />
            <Button
              onClick={() =>
                activeTab === 0
                  ? rulesModal.openModal({ type: "LEADERBOARD" })
                  : rulesModal.openModal({ type: "RAFFLE" })
              }
              className="h-full"
              disabled={false}
              variant={"secondary"}
              size={"icon"}
            >
              <Icons.Info className="size-4" />
            </Button>
          </div>
        </div>

        {activeTab === 0 && <LeaderBoard />}
        {activeTab === 1 && <RaffleBoard />}
        {activeTab === 2 && <Tickets />}
      </div>
    </div>
  );
};

export { LeaderBoard, LeaderBoardWrapper, RaffleBoard };
