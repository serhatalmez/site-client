import { t } from "@lingui/core/macro";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Tabs } from "@/components/tabs";
import { Button } from "@/components/ui/button";
import { getUsedAffiliateCode } from "@/features/affiliates/domain";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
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

  const { isMobile } = useDeviceSize();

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
          `fixed top-0 z-[-1] h-96 w-full overflow-hidden max-md:hidden [background-image:radial-gradient(50%_100%_at_50%_0%,_#202430_0%,_#111218_75%,_transparent_100%)]`,
        )}
      />
      <Image
        src={
          activeTab === 1
            ? !isMobile
              ? "https://cdn.csgold.bet/assets/v2/lb/rf_header_image.webp"
              : "https://cdn.csgold.bet/assets/v2/lb/rf_header_image_mobile.webp"
            : !isMobile
              ? "https://cdn.csgold.bet/assets/v2/lb/lb_header_image_v2.webp"
              : "https://cdn.csgold.bet/assets/v2/lb/lb_header_image_mobile.webp"
        }
        alt={activeTab === 0 ? "Leaderboard Header" : "Raffle Header"}
        fill
        className={
          "absolute !-top-40 right-0 !h-[71vh] w-full max-md:!-top-32 max-md:!h-[82vh] lg:max-w-[80vw]"
        }
      />
      <div className="main-padding relative flex w-full flex-col items-center gap-12 max-md:gap-4">
        <div className="flex w-full items-center justify-between max-md:flex-col">
          <Tabs
            onTabChange={(index) => setActiveTab(index)}
            currentIndex={activeTab}
            buttonClassName="px-6 py-3 h-full"
            containerClassName="h-full"
            tabsClassName="h-full max-md:flex-nowrap max-md:h-12"
            showContent={false}
            tabs={[
              {
                name: t`Weekly`,
                content: <></>,
              },
              {
                name: t`Raffle`,
                content: <></>,
              },
              ...(me && haveUsedCode
                ? [
                    {
                      name: `${creatorName}`,
                      content: <></>,
                    },
                  ]
                : []),
            ]}
          />
          <div className="text-2xl font-bold text-white max-md:mt-2 max-md:text-lg lg:absolute lg:left-1/2 lg:-translate-x-1/2">
            {activeTab === 0
              ? t`Weekly Leaderboard`
              : activeTab === 1
                ? t`Raffle`
                : activeTab === 2
                  ? t`${creatorName} Leaderboard`
                  : t`My Leaderboard`}
          </div>
          <Button
            onClick={() =>
              activeTab === 1
                ? rulesModal.openModal({ type: "RAFFLE" })
                : activeTab === 0
                  ? rulesModal.openModal({ type: "LEADERBOARD" })
                  : activeTab === 2
                    ? rulesModal.openModal({ type: "LEADERBOARD" })
                    : undefined
            }
            disabled={false}
            variant={"ghost"}
            size={"icon"}
          >
            <Info className="size-4 text-light-3" />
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
