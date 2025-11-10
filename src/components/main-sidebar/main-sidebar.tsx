"use client";

import { defineMessage, t } from "@lingui/core/macro";
import { Trans as TransMacro } from "@lingui/react/macro";
import { useQuery } from "@tanstack/react-query";
import { Key } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { fetchInfoUser } from "@/app/(csgold)/rewards/api/rewards-api";
import { Games, More } from "@/features/app/constants/sidebar";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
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
import { cn } from "@/lib/utils";
import {
  transformDepositCaseForModal,
  transformRakeCaseForModal,
} from "@/utils/rewards-data-transform";

import AppSidebarUser from "../app-sidebar-user";
import { Loader } from "../loader";
import { Button } from "../ui/button";
import { Sidebar, SidebarContent } from "../ui/sidebar";
import { SidebarMenuSection } from "./sidebar-menu-section";

export function AppSidebar() {
  const { me, sidebarStates } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      sidebarStates: state.sidebarStates,
    })),
  );
  const router = useRouter();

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
    <Sidebar
      className="overflow-hidden !shadow-sidebarbox"
      collapsible="icon"
      open={open}
      setOpen={(toggle) => toggleSidebar(toggle)}
      side="left"
    >
      <div
        className={cn(
          "flex h-[60px] flex-row items-center justify-between gap-3 px-6 w-full group-data-[collapsible=icon]:!px-2 transition-all duration-200",
        )}
      >
        <div className="max-xl:hidden">
          <Button
            variant="link"
            size="icon"
            className="flex !size-10"
            onClick={() => toggleSidebar()}
          >
            <SidebarIcon className="!size-5" />
          </Button>
        </div>

        <div className="flex w-full flex-nowrap gap-1.5 overflow-hidden group-data-[collapsible=icon]:pointer-events-none">
          <Button
            variant={"flat"}
            onClick={() => router.push("/")}
            className="h-9 w-full"
          >
            <TransMacro id="sidebar.header.games">Games</TransMacro>
          </Button>
          <Button
            variant={"green"}
            disabled
            onClick={() => router.push("/match-betting")}
            className="h-9 w-full !px-3"
          >
            <TransMacro id="sidebar.header.sports">Sports</TransMacro>
          </Button>
        </div>
      </div>
      <SidebarContent className="px-6 transition-all duration-200 group-data-[collapsible=icon]:!px-2">
        <div
          className={cn(
            "hide-scrollbar overflow-y-auto overflow-x-hidden flex flex-col gap-3 pb-4",
            me && "mt-2",
          )}
        >
          <div className="my-3 w-full">
            <AppSidebarUser />
          </div>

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
          />

          <SidebarMenuSection
            title={defineMessage({
              id: "sidebar.section.games",
              message: "Games",
            })}
            items={Games}
            open={states.games}
            setOpen={(open) => setStates((prev) => ({ ...prev, games: open }))}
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
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
