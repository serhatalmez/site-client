"use client";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { OtherEntries } from "@/app/leaderboard/components/other-entries";
import { TopThree } from "@/app/leaderboard/components/top-three";
import { Modal } from "@/components//modal";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Icons } from "@/constants/icons";
// import { useLeaderboardContext } from "@/contexts/LeaderBoardContext";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

import LeaderboardTimer from "./leaderboard-timer";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import {
  getLastRaffleBoard,
  getLeaderboard,
  getTicketInfo,
} from "@/features/leaderboard/domain";
import { TicketInfo } from "@/contexts/LeaderBoardContext/types";
import { useMutation, useQuery } from "@tanstack/react-query";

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
      isMobile: state.isMobile,
      me: state.me,
    })),
  );

  const leaderboardRulesModal = useModal(EModalType.INFO_MODAL);
  const raffleRulesModal = useModal(EModalType.INFO_MODAL);

  return (
    <div className="flex justify-center w-full">
      <div className="flex flex-col w-full pb-2 main-padding">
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

          <div className="flex items-center gap-2">
            {!isTicketScreen && !isRaffle && (
              <>
                <LeaderboardTimer endDate={leaderboardEndDate} />
                <Button
                  onClick={() =>
                    leaderboardRulesModal.openModal({ type: "LEADERBOARD" })
                  }
                  disabled={false}
                  variant={"secondary"}
                  size={"icon"}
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
                  variant={"secondary"}
                  className="min-w-32"
                >
                  Show last raffle
                </Button>
                <Button
                  onClick={() => raffleRulesModal.openModal({ type: "RAFFLE" })}
                  disabled={false}
                  variant={"secondary"}
                  size={"icon"}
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
            <div className="relative mt-32">
              <Image
                src="https://cdn.csgold.bet/assets/v2/artworks/ticket-case-v2.png"
                alt="BK"
                width={434}
                height={534}
                className="mx-auto"
              />

              <div className="flex flex-col items-center gap-4 mt-">
                <div className="relative inline-block">
                  <Button
                    onClick={handleShowTicketInfo}
                    disabled={!me}
                    size={"md"}
                  >
                    Raffle Info
                  </Button>
                  <div className="absolute z-10 -right-4 -top-3"></div>
                </div>
                <LeaderboardTimer endDate={raffleEndDate} variant="boxed" />
              </div>

              <Modal
                isOpen={showTicketInfo}
                onClose={() => setShowTicketInfo(false)}
                title="Snowballs Info"
                className="border border-gray-secondary bg-dark-secondary"
              >
                <div className="p-4 space-y-4">
                  {ticketInfo ? (
                    <>
                      <div className="pb-4 border-b border-gray-b">
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-white/50">
                            Snowballs Claimed
                          </p>
                          <p className="flex items-center gap-2 font-bold text-white">
                            {ticketInfo.tickets}
                          </p>
                        </div>
                      </div>
                      <div className="pb-4 border-b border-gray-b">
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
              {!isMobile && !isRaffle && (
                <>
                  <div className="h-36" />
                  <TopThree />
                </>
              )}

              <div className="h-8" />
              <div className="flex flex-col gap-5">
                <OtherEntries />
                <div className="absolute bottom-0 left-0 h-[160px] w-full bg-fade-to-background" />
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export { LeaderBoard };
