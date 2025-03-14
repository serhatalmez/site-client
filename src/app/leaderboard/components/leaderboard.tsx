import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { OtherEntries } from "@/app/leaderboard/components/other-entries";
import { TopThree } from "@/app/leaderboard/components/top-three";
import { Modal } from "@/components/modal";
import { Tabs } from "@/components/tabs";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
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
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
  const { data: initialRaffleData } = useQuery({
    queryKey: ["GET_LAST_RAFFLE_BOARD"],
    queryFn: getLastRaffleBoard,
  });

  const { data: initialTicketInfo } = useQuery({
    queryKey: ["GET_TICKET_INFO"],
    queryFn: getTicketInfo,
    enabled: !!me,
  });

  useEffect(() => {
    if (initialRaffleData) {
      useLeaderboardStore.setState({
        raffleEndDate: initialTicketInfo?.data.endDate,
        leaderboard: initialRaffleData.data,
        loading: false,
        isRaffle: true,
      });
    }
  }, [initialRaffleData, initialTicketInfo]);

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
  const [isTicketScreen, setIsTicketScreen] = useState(false);

  useEffect(() => {
    useLeaderboardStore.setState({ isRaffle: false, loading: true });
  }, []);

  const { data: initialData } = useQuery({
    queryKey: ["leaderboard"],
    queryFn: getLeaderboard,
  });

  useEffect(() => {
    if (initialData) {
      useLeaderboardStore.setState({
        leaderboard: initialData.data,
        leaderboardEndDate: initialData.data.endDate,
        loading: false,
        isRaffle: false,
      });
    }
  }, [initialData]);

  const { isTablet } = useAppStore(
    useShallow((state) => ({
      isTablet: state.isTablet,
      me: state.me,
    })),
  );

  return (
    <div className="flex w-full flex-col">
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
          </div>
        ) : (
          <div className="relative mt-4">
            {!isTablet && (
              <>
                <div className="h-36" />
                <TopThree />
              </>
            )}

            <div className="h-8" />
            <div className="flex flex-col gap-5">
              <OtherEntries isRaffle={false} />
              <div className="absolute bottom-0 left-0 h-[160px] w-full bg-fade-to-background" />
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};

const Tickets = () => {
  const { raffleEndDate, ticketInfo } = useLeaderboardStore();

  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const [showTicketInfo, setShowTicketInfo] = useState(false);

  const { data: initialData } = useQuery({
    queryKey: ["GET_TICKET_INFO"],
    queryFn: getTicketInfo,
    enabled: !ticketInfo && !!me,
  });

  useEffect(() => {
    if (initialData && !ticketInfo) {
      useLeaderboardStore.setState({
        raffleEndDate: initialData.data.endDate,
        ticketInfo: initialData.data,
        loading: false,
        isRaffle: true,
      });
    }
  }, [initialData]);

  const handleShowTicketInfo = () => {
    setShowTicketInfo(true);
  };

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
  const { raffleEndDate } = useLeaderboardStore();
  const { leaderboardEndDate } = useLeaderboardStore();
  const [activeTab, setActiveTab] = useState(0);

  const searchParams = useSearchParams();
  const tab = searchParams.get("tab");

  useEffect(() => {
    if (tab) {
      setActiveTab(tab === "raffle" ? 1 : 0);
    }
  }, [tab]);

  const rulesModal = useModal(EModalType.INFO_MODAL);

  return (
    <div className="flex w-full justify-center">
      <div className="main-padding flex w-full flex-col items-center max-md:gap-4">
        <div className="flex w-full justify-between max-md:flex-col">
          <div className="w-full md:w-[30rem]">
            <Tabs
              onTabChange={(index) => setActiveTab(index)}
              currentIndex={activeTab}
              tabs={[
                {
                  name: "Weekly",
                  icon: <Icons.Leaderboard />,
                  content: <></>,
                },
                {
                  name: "Raffle",
                  icon: <Icons.Leaderboard />,
                  content: <></>,
                },
                {
                  name: "Tickets",
                  icon: <Icons.TicketYellow />,
                  content: <></>,
                },
              ]}
            />
          </div>
          <div className="flex h-10 items-center gap-2">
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
