import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";

import { OtherEntries } from "@/app/leaderboard/components/other-entries";
import { TopThreeNormal } from "@/app/leaderboard/components/top-three";
import { Tabs } from "@/components/tabs";
import { Button } from "@/components/ui/button";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import {
  getLastRaffleBoard,
  getLeaderboard,
  getTicketInfo,
} from "@/features/leaderboard/domain";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Info from "@/icons/info_filled.svg";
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

  return (
    <div className="flex w-full flex-col">
      <div className="relative mt-4">
        <TopThreeNormal />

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
  const { isMobile } = useDeviceSize();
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
          `fixed top-0 z-[-1] h-full w-full overflow-hidden max-md:hidden [background-image:radial-gradient(50%_100%_at_50%_0%,_#202430_0%,_#111218_75%)]`,
        )}
      />
      <Image
        src={
          !isMobile
            ? "/assets/v2/lb/lb_header_image.webp"
            : "/assets/v2/lb/lb_header_image_mobile.png"
        }
        alt="Leaderboard Header"
        fill
        className="absolute !-top-40 !h-[53vh] w-full max-md:!top-0 max-md:!h-[57vh]"
      />
      <div className="main-padding relative flex w-full flex-col items-center gap-12">
        <div className="flex size-full items-center justify-between max-md:flex-col">
          <Tabs
            onTabChange={(index) => setActiveTab(index)}
            currentIndex={activeTab}
            buttonClassName="px-6 py-3 h-full"
            containerClassName="h-full"
            tabsClassName="h-full"
            showContent={false}
            tabs={[
              {
                name: "Weekly",
                content: <></>,
              },
              {
                name: "Raffle",
                content: <></>,
              },
            ]}
          />
          <div className="text-2xl font-bold text-white max-md:mt-2 max-md:text-lg lg:absolute lg:left-1/2 lg:-translate-x-1/2">
            {activeTab === 0 ? "Leaderboard" : "Raffle"}
          </div>
          <Button
            onClick={() =>
              activeTab === 0
                ? rulesModal.openModal({ type: "LEADERBOARD" })
                : rulesModal.openModal({ type: "RAFFLE" })
            }
            disabled={false}
            variant={"ghost"}
            size={"icon"}
          >
            <Info className="size-4 text-light-3" />
          </Button>
        </div>

        {/* <div className="flex w-full   justify-between max-md:flex-col">
          <div className="flex h-10 items-center gap-2">
            <LeaderboardTimer
              endDate={activeTab === 0 ? leaderboardEndDate : raffleEndDate}
            />

          </div>
        </div> */}

        {activeTab === 0 && <LeaderBoard />}
        {activeTab === 1 && <Tickets />}
      </div>
    </div>
  );
};

export { LeaderBoardWrapper };
