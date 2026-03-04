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

import { CoinDisplayer } from "@/components/coin-displayer";
import { TextMorph } from "@/components/text-morph";
import CreatorLeaderboardPage from "./components/creator-lb-page";
import { LBHeaderTimer } from "./components/lb-header-timer";
import { Leaderboard } from "./components/leaderboard";

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState(0);

  const searchParams = useSearchParams();

  const tab = searchParams.get("tab");

  const { data: leaderboardResponse } = useQuery({
    queryKey: ["leaderboards"],
    queryFn: getLeaderboards,
  });

  const leaderboards = leaderboardResponse?.data || [];

  useEffect(() => {
    if (tab) {
      setActiveTab(tab === "raffle" ? 1 : 0);
    }
  }, [tab]);

  return (
    <div className="relative flex w-full justify-center">
      <div className="main-padding relative flex w-full flex-col items-center gap-16">
        <div className="relative flex w-full flex-col gap-8">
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
          </div>
          <div className="flex w-full justify-between gap-3">
            <div className="flex flex-col gap-3 md:gap-6">
              <h1 className="inline-flex font-bold text-light-1 max-md:flex-col md:gap-2.5 md:text-4xl">
                <CoinDisplayer
                  amount={leaderboards[activeTab]?.prizeDistribution.reduce(
                    (acc, prize) => acc + prize,
                    0,
                  )}
                  animate
                  className="max-md:text-lg!"
                  size={"3xl"}
                />
                <TextMorph as={"span"}>
                  {leaderboards[activeTab]?.name || t`Leaderboard`}
                </TextMorph>
              </h1>

              <p className="max-w-(--breakpoint-sm) text-sm font-medium leading-6 text-light-4">
                {leaderboards[activeTab]?.metadata?.description ||
                  t`No description available.`}
              </p>
            </div>

            <LBHeaderTimer endDate={leaderboards[activeTab]?.endDate || null} />
          </div>
        </div>
        <Leaderboard data={leaderboards[activeTab]} />
      </div>
    </div>
  );
}
