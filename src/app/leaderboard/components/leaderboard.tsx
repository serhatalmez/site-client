import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";

import { OtherEntries } from "@/app/leaderboard/components/other-entries";
import { TopThree } from "@/app/leaderboard/components/top-three";
import { Tabs } from "@/components/tabs";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import {
  getLastRaffleBoard,
  getLeaderboard,
  getTicketInfo,
} from "@/features/leaderboard/domain";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Leaderboard from "@/icons/leaderboard.svg";
import TicketYellow from "@/icons/ticketYellow.svg";
import { cn } from "@/lib/utils";

import LeaderBoardNewRaffle from "./raffle/new-raffle";

const RaffleBoard = () => {
  const { data: initialRaffleData } = useQuery({
    queryKey: ["GET_LAST_RAFFLE_BOARD"],
    queryFn: getLastRaffleBoard,
  });

  const { data: initialTicketInfo } = useQuery({
    queryKey: ["GET_TICKET_INFO"],
    queryFn: getTicketInfo,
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
      <div className="relative">
        <div className="flex flex-col gap-5">
          <OtherEntries isRaffle={true} />
          <div className="absolute bottom-0 left-0 h-[160px] w-full bg-fade-to-background" />
        </div>
      </div>
    </div>
  );
};

const LeaderBoard = () => {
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

  const { isTablet, isMobile } = useDeviceSize();

  return (
    <div className="flex w-full flex-col">
      <div className="relative mt-4">
        {!isTablet && !isMobile && (
          <>
            <div className="h-36" />
            <TopThree />
            <div className="h-8" />
          </>
        )}

        <div className="flex flex-col gap-5">
          <OtherEntries isRaffle={false} />
          <div className="absolute bottom-0 left-0 h-[160px] w-full bg-fade-to-background" />
        </div>
      </div>
    </div>
  );
};

const Tickets = () => {
  const { raffleEndDate, ticketInfo } = useLeaderboardStore();

  const [showTicketInfo, setShowTicketInfo] = useState(false);

  const { data: initialData } = useQuery({
    queryKey: ["GET_TICKET_INFO"],
    queryFn: getTicketInfo,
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

  return <LeaderBoardNewRaffle endDate={raffleEndDate} />;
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
    <div className="relative flex w-full justify-center">
      <div
        className={cn(
          `fixed top-0 z-[-1] h-full w-full overflow-hidden [background-image:radial-gradient(50%_100%_at_50%_0%,_#202430_0%,_#111218_75%)]`,
        )}
      />

      <div className="main-padding flex w-full flex-col items-center gap-12">
        <div className="flex w-full   justify-between max-md:flex-col">
          <Tabs
            onTabChange={(index) => setActiveTab(index)}
            currentIndex={activeTab}
            buttonClassName="  px-6 py-3  h-[42px] "
            tabs={[
              {
                name: "Weekly",
                icon: <Leaderboard />,
                content: <></>,
              },
              {
                name: "Raffle",
                icon: <Leaderboard />,
                content: <></>,
              },
              {
                name: "Tickets",
                icon: <TicketYellow />,
                content: <></>,
              },
            ]}
          />
        </div>

        {/* <div className="flex w-full   justify-between max-md:flex-col">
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
              <Info className="size-4 text-light-3" />
            </Button>
          </div>
        </div> */}

        {activeTab === 0 && <LeaderBoard />}
        {activeTab === 1 && <RaffleBoard />}
        {activeTab === 2 && <Tickets />}
      </div>
    </div>
  );
};

export { LeaderBoardWrapper };
