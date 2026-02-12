"use client";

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
import { getLeaderboards } from "@/features/leaderboard/domain";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Info from "@/icons/info_filled.svg";
import { cn } from "@/lib/utils";

import CreatorLeaderboardPage from "./components/creator-lb-page";
import { Leaderboard } from "./components/leaderboard";
import { LBHeaderTimer } from "./components/lb-header-timer";
import { CoinDisplayer } from "@/components/coin-displayer";
import { TextMorph } from "@/components/text-morph";

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState(0);

  const searchParams = useSearchParams();

  const tab = searchParams.get("tab");

  const { data: leaderboardResponse } = useQuery({
    queryKey: ["leaderboards"],
    queryFn: getLeaderboards,
  });

  const leaderboards = leaderboardResponse?.data || [];

  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  useEffect(() => {
    if (tab) {
      setActiveTab(tab === "raffle" ? 1 : 0);
    }
  }, [tab]);

  const rulesModal = useModal(EModalType.INFO_MODAL);

  return (
    <div className="relative flex w-full justify-center">
      <div className="main-padding relative flex w-full flex-col items-center gap-16">
        <div className="flex flex-col w-full gap-8 relative">
          <div className="flex w-full items-center justify-between max-md:flex-col">
            <Tabs
              onTabChange={(index) => setActiveTab(index)}
              currentIndex={activeTab}
              containerClassName="h-fit max-md:w-full"
              buttonClassName="max-md:h-10 max-md:w-full"
              tabsClassName="h-full max-md:flex-nowrap max-md:w-full max-md:h-fit"
              showContent={false}
              tabs={[
                ...leaderboards.map((lb) => ({
                  name: lb.name,
                })),
              ]}
            />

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
          <div className="absolute right-4 top-4">
            <LBHeaderTimer endDate={leaderboards[activeTab]?.endDate || null} />
          </div>
          <div className="flex flex-col gap-6">
            <h1 className="text-4xl font-bold text-light-1 inline-flex gap-2.5">
              <CoinDisplayer
                amount={activeTab === 0 ? 25000 : 12500}
                animate
                size={"3xl"}
              />
              <TextMorph as={"span"}>
                {leaderboards[activeTab]?.name || t`Leaderboard`}
              </TextMorph>
            </h1>
            <p className="text-sm text-light-4 max-w-screen-sm leading-6 font-medium">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Doloribus, assumenda consequuntur. Libero nemo, recusandae minus,
              dolores debitis dignissimos dolor eum excepturi reiciendis saepe
              fuga ab beatae? Numquam repudiandae ipsum assumenda.
            </p>
          </div>
        </div>
        <Leaderboard data={leaderboards[activeTab]} />
      </div>
    </div>
  );
}
