"use client";

import { defineMessage, t } from "@lingui/core/macro";
import { Trans as TransMacro } from "@lingui/react/macro";
import { useQuery } from "@tanstack/react-query";
import { Key } from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { fetchInfoUser } from "@/app/rewards/api/rewards-api";
import { Games, More } from "@/features/app/constants/sidebar";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import { LIVE_QUERY_KEYS } from "@/features/landing/constants";
import { getEvents } from "@/features/landing/domain";
import { EModalType } from "@/features/modal/types";
import {
  CASE_TYPE_LABELS,
  CASE_TYPES,
  RAKEBACK_IMAGES,
  REWARDS_QUERY_KEYS,
} from "@/features/rewards/constants";
import { useModal } from "@/hooks/useModal";
import GiftIcon from "@/icons/gift_filled.svg";
import SidebarIcon from "@/icons/sidebar.svg";
import Spin from "@/icons/spin.svg";
import Sports from "@/icons/sports.svg";
import { cn } from "@/lib/utils";
import {
  transformDepositCaseForModal,
  transformRakeCaseForModal,
} from "@/utils/rewards-data-transform";

import { Loader } from "../loader";
import { Button } from "../ui/button";
import { Sidebar, SidebarContent } from "../ui/sidebar";
import EventCardNew from "./event-card-new";
import { SidebarMenuSection } from "./sidebar-menu-section";

export function AppSidebar() {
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

  const rakeCases = CASE_TYPES.filter(
    (type) => rewardsResponse?.data?.rakeCases[type],
  );

  const depositCasesWithKeys =
    rewardsResponse?.data?.depositCases?.filter(
      (depositCase) => (depositCase.keysAmount ?? 0) > 0,
    ) || [];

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
            "flex h-[60px] flex-row items-center justify-between gap-3 mb-1 px-6 group-data-[collapsible=icon]:mb-3 w-full group-data-[collapsible=icon]:!px-2 transition-all duration-200",
            "group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:h-auto group-data-[collapsible=icon]:gap-0",
          )}
        >
          <div className="flex w-full flex-nowrap gap-1.5 overflow-hidden rounded-lg bg-dark-2 p-1 group-data-[collapsible=icon]:order-2 group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:items-stretch">
            <Button
              variant={
                !pathname?.startsWith("/match-betting") ? "flat" : "ghost"
              }
              onClick={() => router.push("/")}
              className="h-9 w-full gap-1.5 rounded-md text-sm font-semibold group-data-[collapsible=icon]:w-full group-data-[collapsible=icon]:px-3"
              size="xs"
            >
              <Spin />
              <span className="group-data-[collapsible=icon]:hidden">
                <TransMacro id="sidebar.header.casino">Casino</TransMacro>
              </span>
            </Button>
            <Button
              variant={
                pathname?.startsWith("/match-betting") ? "flat" : "ghost"
              }
              onClick={() => router.push("/match-betting")}
              className="h-9 w-full gap-1.5 rounded-md text-sm font-semibold group-data-[collapsible=icon]:w-full group-data-[collapsible=icon]:px-3"
              size="xs"
              disabled
            >
              <Sports />
              <span className="group-data-[collapsible=icon]:hidden">
                <TransMacro id="sidebar.header.sports">Sports</TransMacro>
              </span>
            </Button>
          </div>
          <div className="flex h-[60px] items-center justify-center group-data-[collapsible=icon]:order-1">
            <Button variant="link" size="icon" onClick={() => toggleSidebar()}>
              <SidebarIcon className="!size-4" />
            </Button>
          </div>
        </div>
        <SidebarContent className="px-6 transition-all duration-200 group-data-[collapsible=icon]:!px-2">
          <div
            className={cn(
              "hide-scrollbar overflow-y-auto overflow-x-hidden flex flex-col gap-3 pb-4",
            )}
          >
            <SidebarMenuSection
              title={
                <div className="left-0 flex w-full items-center justify-start gap-2 overflow-hidden group-data-[collapsible=icon]:gap-0">
                  <GiftIcon className="!size-3.5 text-green-2" />
                  <span className="text-green-2 transition-all duration-300 ease-in-out group-data-[collapsible=icon]:max-w-0">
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
                  <div className="flex size-full flex-col last:mb-2">
                    {depositCasesWithKeys?.map((case_, _index) => {
                      return (
                        <div
                          key={`deposit-${case_.id}`}
                          className="group/section flex h-10 cursor-pointer items-center justify-between px-4 transition-all duration-200 group-data-[collapsible=icon]:!px-3"
                          onClick={() => {
                            inspectRewardCaseModal.openModal({
                              ...transformDepositCaseForModal(case_, false),
                            });
                          }}
                        >
                          <div className="flex items-center gap-2">
                            <Image
                              src={case_.imageUrl || "/placeholder-image.png"}
                              alt={case_.name}
                              width={36}
                              height={26}
                              className="-mx-2 mb-0.5"
                            />
                            <span className="truncate text-sm font-semibold text-light-3 transition-colors duration-150 group-hover/section:text-light-1">
                              {case_.name}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <Key className="!size-3 text-yellow-2" />
                            <span className="text-sm font-bold">
                              {case_.keysAmount ?? 0}{" "}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                    {rakeCases?.map((type) => {
                      const prizePool = rewardsResponse?.data?.rakeCases[type];
                      if (!prizePool) return null;
                      return (
                        <div
                          key={`rake-${type}`}
                          className="group/section flex h-10 cursor-pointer items-center justify-between px-4 transition-all duration-200 group-data-[collapsible=icon]:!px-3"
                          onClick={() => {
                            inspectRewardCaseModal.openModal({
                              ...transformRakeCaseForModal(
                                prizePool,
                                type,
                                false,
                              ),
                            });
                          }}
                        >
                          <div className="flex items-center gap-2">
                            <Image
                              src={RAKEBACK_IMAGES[type]}
                              alt={type}
                              width={26}
                              height={16}
                              className="-mx-0.5 mb-0.5"
                            />
                            <span className="truncate text-sm font-semibold text-light-3 transition-colors duration-150 group-hover/section:text-light-1">
                              {t(CASE_TYPE_LABELS[type])}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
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
            {/* <div className="flex flex-col gap-2">
              <EventCard
                prizePool={
                  events?.data?.leaderboard?.prizeDistribution?.reduce(
                    (acc, curr) => acc + curr,
                    0,
                  ) ?? 0
                }
                endDate={events?.data?.leaderboard?.endDate ?? ""}
                icon={
                  "https://cdn.csgold.bet/assets/v2/lb/golden_kings_fullsize.webp"
                }
                route={"/leaderboard?tab=leaderboard"}
                color={"#F0B90B"}
                variant="gold"
                svgIcon={Coin}
              />
              <EventCard
                prizePool={events?.data?.raffle?.prize ?? 0}
                endDate={events?.data?.raffle?.endDate ?? ""}
                icon={
                  "https://media.discordapp.net/attachments/1345929085175599185/1436016322885718179/mafia-raffle-fullsize.webp?ex=690e11eb&is=690cc06b&hm=63680fb1e65e28364ce784948f4fecf5244c3d4a3148fdec22d7322df29024a4&=&format=webp&width=1215&height=842"
                }
                route={"/leaderboard?tab=raffle"}
                color={"#B03535"}
                variant="red"
                svgIcon={Ticket}
              />
            </div> */}

            <EventCardNew
              prizePool={300000}
              route="/leaderboard?tab=raffle"
              icon="https://cdn.csgold.bet/assets/v2/event/raffle_mafia.webp"
              background="https://cdn.csgold.bet/assets/v2/event/raffle_mafia_event_card.webp"
              enterButtonVariant="red"
              size={open ? "default" : "icon"}
            />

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

            {/* <EventCardNew
              prizePool={300000}
              route="/advent-calendar"
              iconScale={1.2}
              icon="https://cdn.csgold.bet/assets/v2/advent-2025/cozy_christmas.webp"
              background="https://cdn.csgold.bet/assets/v2/event/christmas_event_card.webp"
              enterButtonVariant="green"
            /> */}
          </div>
        </SidebarContent>
      </Sidebar>
    </div>
  );
}
