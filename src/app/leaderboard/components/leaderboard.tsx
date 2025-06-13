import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { OtherEntries } from "@/app/leaderboard/components/other-entries";
import { TopThreeNormal } from "@/app/leaderboard/components/top-three";
import { Tabs } from "@/components/tabs";
import { Button } from "@/components/ui/button";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import {
  getLastRaffleBoard,
  getLeaderboard,
  getTicketInfo,
} from "@/features/leaderboard/domain";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Clock from "@/icons/clock.svg";
import Info from "@/icons/info_filled.svg";
import Trophy from "@/icons/trophy.svg";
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
    if (initialRaffleData && initialTicketInfo?.data) {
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

  const [timeRemaining, setTimeRemaining] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [userPlacement, setUserPlacement] = useState<number | null>(null);

  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  useEffect(() => {
    if (initialData && initialData.data) {
      useLeaderboardStore.setState({
        leaderboard: initialData.data,
        leaderboardEndDate: initialData.data.endDate,
        loading: false,
        isRaffle: false,
      });
      setEndDate(initialData.data.endDate);

      if (!me) return;

      for (let i = 0; i < initialData.data.entries.length; i++) {
        const entry = initialData.data.entries[i];
        if (entry.userId === me.id) {
          setUserPlacement(i + 1);
          break;
        }
      }
    }
  }, [initialData]);

  const getTimeRemaining = () => {
    const now = new Date();
    const end = new Date(endDate);
    const total = end.getTime() - now.getTime();
    const seconds = Math.floor((total / 1000) % 60);
    const minutes = Math.floor((total / 1000 / 60) % 60);
    const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
    const days = Math.floor(total / (1000 * 60 * 60 * 24));
    return `${days}d ${hours}h ${minutes}m ${seconds}s`;
  };

  useEffect(() => {
    const updateTimeRemaining = () => {
      setTimeRemaining(getTimeRemaining());
    };

    updateTimeRemaining();
    const timer = setInterval(updateTimeRemaining, 1000);

    return () => clearInterval(timer);
  }, [endDate]);

  return (
    <div className="flex w-full flex-col">
      <div className="relative mt-4">
        <TopThreeNormal />

        <div className="flex flex-col gap-2.5">
          <div className="flex w-full items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy className="size-4 text-light-2" />
              <span className="font-semibold text-light-2">
                {userPlacement ? `#${userPlacement}` : "#N/A"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="size-4 text-yellow-2" />
              <span className="font-medium text-yellow-2">{timeRemaining}</span>
            </div>
          </div>
          <OtherEntries isRaffle={false} />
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
    if (initialData && initialData.data && !ticketInfo) {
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
          `fixed top-0 z-[-1] h-96 w-full overflow-hidden max-md:hidden [background-image:radial-gradient(50%_100%_at_50%_0%,_#202430_0%,_#111218_75%,_transparent_100%)]`,
        )}
      />
      <Image
        src={
          activeTab === 0
            ? !isMobile
              ? "/assets/v2/lb/lb_header_image_v2.webp"
              : "/assets/v2/lb/lb_header_image_mobile.webp"
            : !isMobile
              ? "/assets/v2/lb/rf_header_image.webp"
              : "/assets/v2/lb/rf_header_image_mobile.webp"
        }
        alt={activeTab === 0 ? "Leaderboard Header" : "Raffle Header"}
        fill
        className={
          "absolute !-top-40 right-0 !h-[71vh] w-full max-md:!-top-32 max-md:!h-[82vh] lg:max-w-[80vw]"
        }
      />
      <div className="main-padding relative flex w-full flex-col items-center gap-12 max-md:gap-4">
        <div className="flex size-full items-center justify-between max-md:flex-col">
          <Tabs
            onTabChange={(index) => setActiveTab(index)}
            currentIndex={activeTab}
            buttonClassName="px-6 py-3 h-full"
            containerClassName="h-full"
            tabsClassName="h-full max-md:h-12"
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
