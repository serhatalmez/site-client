import { t } from "@lingui/core/macro";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Tabs } from "@/components/tabs";
import { Button } from "@/components/ui/button";
import { getUsedAffiliateCode } from "@/features/affiliates/domain";
import { useAppStore } from "@/features/app/store";
import {
  getCreatorLeaderboard,
  getTicketInfo,
} from "@/features/leaderboard/domain";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Info from "@/icons/info_filled.svg";
import { cn } from "@/lib/utils";

import CreatorLeaderboardPage from "./creator-lb-page";
import { Leaderboard } from "./leaderboard";
import LeaderBoardNewRaffle from "./raffle/new-raffle";

const Tickets = () => {
  const { raffleEndDate, ticketInfo } = useLeaderboardStore();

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
  }, [initialData, ticketInfo]);

  return <LeaderBoardNewRaffle endDate={raffleEndDate} />;
};

const LeaderboardWrapper = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [creatorName, setCreatorName] = useState("");
  const [haveUsedCode, setHaveUsedCode] = useState(false);

  const searchParams = useSearchParams();

  const tab = searchParams.get("tab");

  const { data: usedCodeData } = useQuery({
    queryKey: ["usedAffiliateCode"],
    queryFn: getUsedAffiliateCode,
  });

  const { data: creatorData } = useQuery({
    queryKey: ["creatorLeaderboard"],
    queryFn: getCreatorLeaderboard,
  });

  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  useEffect(() => {
    if (usedCodeData?.data && creatorData?.data) {
      setHaveUsedCode(true);
      setCreatorName(creatorData.data.affiliate.username);
    }
  }, [usedCodeData, creatorData]);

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
          `fixed top-0 z-[-1] h-96 w-full overflow-hidden max-md:hidden `,
          activeTab === 0
            ? "[background-image:radial-gradient(50%_100%_at_50%_0%,_#493519_0%,_#13141B_75%,_transparent_100%)]"
            : "[background-image:radial-gradient(50%_100%_at_50%_0%,_#202430_0%,_#111218_75%,_transparent_100%)]",
        )}
      />
      <div className="absolute -top-8 left-0 h-[60vh] w-full">
        <Image
          src={
            activeTab === 0
              ? "https://cdn.csgold.bet/assets/v2/lb/kings.webp"
              : "https://cdn.csgold.bet/assets/v2/lb/raffle.webp"
          }
          alt="Leaderboard Background"
          fill
          className={cn(
            "object-fill opacity-5",
            activeTab === 1 && "opacity-10",
          )}
          priority
        />
      </div>

      <div className="main-padding relative flex w-full flex-col items-center gap-12 max-md:gap-4">
        <div className="flex w-full items-center justify-between max-md:flex-col">
          <Tabs
            onTabChange={(index) => setActiveTab(index)}
            currentIndex={activeTab}
            containerClassName="h-fit max-md:w-full"
            buttonClassName="max-md:h-10 max-md:w-full"
            tabsClassName="h-full max-md:flex-nowrap max-md:w-full max-md:h-fit"
            showContent={false}
            tabs={[
              {
                name: t`Weekly`,
              },
              {
                name: t`Raffle`,
              },
              ...(me && haveUsedCode
                ? [
                    {
                      name: `${creatorName}`,
                    },
                  ]
                : []),
            ]}
          />
          {activeTab !== 0 && (
            <div
              className={cn(
                "text-2xl font-bold text-white max-md:mt-2 max-md:text-lg lg:absolute lg:left-1/2 lg:-translate-x-1/2",
                activeTab === 0 && "max-md:hidden",
              )}
            >
              {activeTab === 1
                ? t`Raffle`
                : activeTab === 2
                  ? t`${creatorName} Leaderboard`
                  : t`My Leaderboard`}
            </div>
          )}
          <Button
            onClick={() => {
              let type: string;

              switch (activeTab) {
                case 0:
                  type = "LEADERBOARD";
                  break;
                case 1:
                  type = "RAFFLE";
                  break;
                case 2:
                  type = "LEADERBOARD";
                  break;
                default:
                  type = "LEADERBOARD";
              }

              rulesModal.openModal({ type });
            }}
            disabled={false}
            variant={"ghost"}
            size={"icon"}
            className="max-md:mt-2"
          >
            <Info className="!size-5" />
          </Button>
        </div>

        {activeTab === 0 && <Leaderboard />}
        {activeTab === 1 && <Tickets />}
        {activeTab === 2 && creatorData && creatorData.data && (
          <CreatorLeaderboardPage creatorData={creatorData.data} />
        )}
      </div>
    </div>
  );
};

export { LeaderboardWrapper };
