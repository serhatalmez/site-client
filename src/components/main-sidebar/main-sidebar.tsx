"use client";

import {
  fetchInfoUser,
  fetchDailyCaseForUser,
  fetchRankcaseForUser,
} from "@/features/rewards/domain";
import type { DailyCaseRiskType } from "@/features/battles/types";
import {
  getGames,
  getMore,
  getSidebarEvents,
} from "@/features/app/constants/sidebar-dynamic";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import { LIVE_QUERY_KEYS } from "@/features/landing/constants";
import { getEvents } from "@/features/landing/domain";
import { EModalType } from "@/features/modal/types";
import {
  CASE_TYPES,
  DAILY_CASE_IMAGES,
  REWARDS_QUERY_KEYS,
} from "@/features/rewards/constants";
import { useModal } from "@/hooks/useModal";
import { useSiteConfig } from "@/hooks/useSiteConfig";
import GiftIcon from "@/icons/gift_filled.svg";
import LogoDice from "@/icons/logo_dice.svg";
import SidebarIcon from "@/icons/sidebar.svg";
import Spin from "@/icons/spin.svg";
import Sports from "@/icons/sports.svg";
import { cn } from "@/lib/utils";
import {
  transformDepositCaseForModal,
  transformRakeCaseForModal,
  transformDailyCaseAPIForModal,
  transformRankCaseForModal,
} from "@/utils/rewards-data-transform";
import { defineMessage, t } from "@lingui/core/macro";
import { Trans as TransMacro } from "@lingui/react/macro";
import { useQuery } from "@tanstack/react-query";
import { Key } from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { settings } from "@/utils/settings";
import { Loader } from "../loader";
import { Button } from "../ui/button";
import { Sidebar, SidebarContent } from "../ui/sidebar";
import EventCardNew from "./event-card-new";
import { SidebarMenuSection } from "./sidebar-menu-section";

export function AppSidebar() {
  const currentTheme = settings.themeName;

  const { data: events } = useQuery({
    queryKey: [LIVE_QUERY_KEYS.EVENTS],
    queryFn: getEvents,
  });

  const { me, sidebarStates } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      sidebarStates: state.sidebarStates,
    })),
  );
  const router = useRouter();
  const pathname = usePathname();

  const inspectRewardCaseModal = useModal(EModalType.INSPECT_REWARD_CASE);

  // Get dynamic sidebar configuration
  const Games = useMemo(() => getGames(), []);
  const More = useMemo(() => getMore(), []);
  const sidebarEventsConfig = useMemo(() => getSidebarEvents(), []);

  const { data: rewardsResponse, isLoading } = useQuery({
    queryKey: [REWARDS_QUERY_KEYS.REWARDS_INFO],
    queryFn: fetchInfoUser,
    enabled: !!me,
    staleTime: 1000 * 60 * 2,
    refetchOnWindowFocus: true,
  });

  const [states, setStates] = useState({
    games: true,
    platform: true,
    rewards: false,
  });

  const { isDesktop } = useDeviceSize();

  const open = useMemo(() => sidebarStates.main, [sidebarStates.main]);

  function toggleSidebar(bool?: boolean) {
    useAppStore.setState((state) => ({
      sidebarStates: {
        ...state.sidebarStates,
        main: bool !== undefined ? bool : !state.sidebarStates.main,
      },
    }));
  }

  useEffect(() => {
    toggleSidebar(isDesktop);
  }, [isDesktop]);

  const handleClaimDailyCase = async (riskType: DailyCaseRiskType) => {
    try {
      const response = await fetchDailyCaseForUser(riskType);
      if (response?.success && response.data) {
        inspectRewardCaseModal.openModal(
          transformDailyCaseAPIForModal(response.data, riskType, false),
        );
      }
    } catch (error) {
      console.error("Failed to claim daily case:", error);
    }
  };

  const handleViewRankCase = async (
    caseId: number,
    caseName: string,
    hasKeys: number = 0,
  ) => {
    try {
      const rankCaseResponse = await fetchRankcaseForUser(caseId);
      if (rankCaseResponse?.success && rankCaseResponse.data) {
        inspectRewardCaseModal.openModal(
          transformRankCaseForModal(
            rankCaseResponse.data,
            { case: rankCaseResponse.data.case, timer: 0, keysAmount: hasKeys },
            caseName,
            false,
          ),
        );
      }
    } catch (error) {
      console.error("Failed to fetch rank case:", error);
    }
  };

  return (
    <div
      style={
        {
          "--sidebar-width": "273px",
        } as React.CSSProperties
      }
    >
      <Sidebar
        className="overflow-hidden bg-dark-3 !shadow-sidebarbox"
        collapsible="icon"
        open={open}
        setOpen={(toggle) => toggleSidebar(toggle)}
        side="left"
      >
        <div
          className={cn(
            "flex h-[80px] flex-row items-center justify-between gap-3 mb-1 px-4 border-b border-dark-1 w-full group-data-[collapsible=icon]:!px-2 transition-all duration-200",
            "group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:h-auto group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:border-none",
          )}
        >
          <div className="flex h-[80px] items-center justify-center group-data-[collapsible=icon]:order-1">
            <Button variant="link" size="icon" onClick={() => toggleSidebar()}>
              <SidebarIcon className="!size-4 text-light-3" />
            </Button>
          </div>
          <div className="flex w-full flex-nowrap gap-1.5 overflow-hidden rounded-[10px] bg-dark-1 p-0.5 group-data-[collapsible=icon]:mt-4 group-data-[collapsible=icon]:order-2 group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:items-stretch">
            <Button
              variant={
                !pathname?.startsWith("/match-betting") ? "white" : "ghost"
              }
              onClick={() => router.push("/")}
              className="h-10 w-full gap-1.5 rounded-lg font-semibold group-data-[collapsible=icon]:w-full group-data-[collapsible=icon]:h-9 text-xs group-data-[collapsible=icon]:px-3"
              size="xs"
            >
              <span className="group-data-[collapsible=icon]:hidden">
                <TransMacro id="sidebar.header.casino">Casino</TransMacro>
              </span>
              <LogoDice className="!size-4 hidden group-data-[collapsible=icon]:inline-block" />
            </Button>
            <Button
              variant={
                pathname?.startsWith("/match-betting") ? "white" : "ghost"
              }
              onClick={() => router.push("/match-betting")}
              className="h-10 w-full gap-1.5 rounded-lg text-xs font-semibold group-data-[collapsible=icon]:w-full group-data-[collapsible=icon]:h-9 group-data-[collapsible=icon]:px-3"
              size="xs"
              // disabled
            >
              <span className="group-data-[collapsible=icon]:hidden">
                <TransMacro id="sidebar.header.sports">Sports</TransMacro>
              </span>
              <Sports className="!size-4 hidden group-data-[collapsible=icon]:inline-block" />
            </Button>
          </div>
        </div>
        <SidebarContent className="px-4 pt-4 transition-all duration-200 group-data-[collapsible=icon]:!px-2 group-data-[collapsible=icon]:pt-1">
          <div
            className={cn(
              "hide-scrollbar overflow-y-auto overflow-x-hidden flex flex-col gap-2 pb-4",
            )}
          >
            <SidebarMenuSection
              className="group-data-[collapsible=icon]:!py-3"
              title={
                <div className="left-0 flex w-full items-center justify-start gap-2 overflow-hidden group-data-[collapsible=icon]:gap-0">
                  <GiftIcon className="!size-4 text-green-5 " />
                  <span className="text-green-5 transition-all duration-300 capitalize ease-in-out group-data-[collapsible=icon]:hidden">
                    <TransMacro id="navbar.rewards">Rewards</TransMacro>
                  </span>
                </div>
              }
              items={
                <div>
                  {isLoading && (
                    <div className="flex size-full items-center justify-center pb-4 pt-2">
                      <Loader />
                    </div>
                  )}
                  {!isLoading && (
                    <div className="flex size-full flex-col gap-3">
                      {/* Daily Cases */}
                      {(["low", "medium", "high"] as DailyCaseRiskType[]).map(
                        (type) => (
                          <div
                            key={`daily-${type}`}
                            className="group/section flex cursor-pointer items-center justify-between px-4 transition-all duration-200"
                            onClick={() => handleClaimDailyCase(type)}
                          >
                            <div className="flex items-center gap-2">
                              <Image
                                src={DAILY_CASE_IMAGES[type]}
                                alt={type}
                                width={24}
                                height={24}
                                className="object-contain"
                              />
                              <span className="truncate text-sm font-semibold text-light-3 transition-colors duration-150 group-hover/section:text-light-1 capitalize">
                                {type} Risk Case
                              </span>
                            </div>
                          </div>
                        ),
                      )}

                      {/* Bonus Cases */}
                      {rewardsResponse?.data?.bonusCases &&
                        rewardsResponse.data.bonusCases.length > 0 && (
                          <>
                            {rewardsResponse.data.bonusCases
                              .filter(
                                (bonusCase) => (bonusCase.keysAmount ?? 0) > 0,
                              )
                              .map((bonusCase) => (
                                <div
                                  key={`bonus-${bonusCase.case.id}`}
                                  className="group/section flex cursor-pointer items-center justify-between px-4 transition-all duration-200"
                                  onClick={() =>
                                    handleViewRankCase(
                                      bonusCase.case.id,
                                      bonusCase.case.name,
                                      0,
                                    )
                                  }
                                >
                                  <div className="flex items-center gap-2">
                                    <Image
                                      src={
                                        bonusCase.case.imageUrl ||
                                        "/placeholder-image.png"
                                      }
                                      alt={bonusCase.case.name}
                                      width={24}
                                      height={24}
                                      className="object-contain"
                                    />
                                    <span className="truncate text-sm font-semibold text-light-3 transition-colors duration-150 group-hover/section:text-light-1">
                                      {bonusCase.case.name}
                                    </span>
                                  </div>

                                  <div className="flex items-center gap-1">
                                    <Key className="!size-3 text-primary" />
                                    <span className="text-xs font-bold text-primary">
                                      {bonusCase.keysAmount}
                                    </span>
                                  </div>
                                </div>
                              ))}
                          </>
                        )}

                      {/* Level Cases with Keys */}
                      {rewardsResponse?.data?.levelCases &&
                        rewardsResponse.data.levelCases.length > 0 && (
                          <>
                            {rewardsResponse.data.levelCases
                              .filter(
                                (levelCase) => (levelCase.keysAmount ?? 0) > 0,
                              )
                              .map((levelCase) => (
                                <div
                                  key={`level-${levelCase.case.id}`}
                                  className="group/section flex cursor-pointer items-center justify-between px-4 transition-all duration-200"
                                  onClick={() =>
                                    handleViewRankCase(
                                      levelCase.case.id,
                                      levelCase.case.name,
                                      levelCase.keysAmount || 0,
                                    )
                                  }
                                >
                                  <div className="flex items-center gap-2">
                                    <Image
                                      src={
                                        levelCase.case.imageUrl ||
                                        "/placeholder-image.png"
                                      }
                                      alt={levelCase.case.name}
                                      width={24}
                                      height={24}
                                      className="object-contain"
                                    />
                                    <span className="truncate text-sm font-semibold text-light-3 transition-colors duration-150 group-hover/section:text-light-1">
                                      {levelCase.case.name}
                                    </span>
                                  </div>

                                  <div className="flex items-center gap-1">
                                    <Key className="!size-3 text-primary" />
                                    <span className="text-xs font-bold text-primary">
                                      {levelCase.keysAmount}
                                    </span>
                                  </div>
                                </div>
                              ))}
                          </>
                        )}
                    </div>
                  )}
                </div>
              }
              open={states.rewards}
              setOpen={(open) =>
                setStates((prev) => ({ ...prev, rewards: open }))
              }
              needsAuth
            />

            <SidebarMenuSection
              title={defineMessage({
                id: "sidebar.section.games",
                message: "Games",
              })}
              items={Games}
              open={states.games}
              hasSnow={true}
              setOpen={(open) =>
                setStates((prev) => ({ ...prev, games: open }))
              }
            />

            {sidebarEventsConfig.raffle && (
              <EventCardNew
                route={sidebarEventsConfig.raffle.raffleRoute}
                icon={sidebarEventsConfig.raffle.raffleIcon}
                background={sidebarEventsConfig.raffle.raffleBackground}
                enterButtonVariant="red"
                size={open ? "default" : "icon"}
              />
            )}

            <SidebarMenuSection
              title={defineMessage({
                id: "sidebar.section.platform",
                message: "Platform",
              })}
              items={More}
              open={states.platform}
              setOpen={(open) =>
                setStates((prev) => ({ ...prev, platform: open }))
              }
            />
          </div>
        </SidebarContent>
      </Sidebar>
    </div>
  );
}
