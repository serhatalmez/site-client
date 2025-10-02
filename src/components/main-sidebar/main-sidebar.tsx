"use client";

import { defineMessage, t } from "@lingui/core/macro";
import { Trans as TransMacro } from "@lingui/react/macro";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Crisp } from "crisp-sdk-web";
import { ChevronDown, ChevronUp, Key } from "lucide-react";
import { usePathname } from "next/navigation";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useShallow } from "zustand/react/shallow";

import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";

import { getLeaderboard, getTicketInfo } from "@/features/leaderboard/domain";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import { EModalType } from "@/features/modal/types";
import type { OtherGames } from "@/features/navbar/constants";
import { useModal } from "@/hooks/useModal";
import GiftIcon from "@/icons/gift_filled.svg";
import LeaderboardIcon from "@/icons/leaderboard.svg";
import LinkIcon from "@/icons/link.svg";
import RedeemCode from "@/icons/redeem.svg";
import RewardsIcon from "@/icons/rewards.svg";
import SidebarIcon from "@/icons/sidebar.svg";
import Vault from "@/icons/vault.svg";
import { cn } from "@/lib/utils";
import { isBrowser } from "@/utils/is-browser";

import AppSidebarUser from "../app-sidebar-user";
import { RewardsDropDown } from "../rewards-dropdown";
import { Button } from "../ui/button";
import { Sidebar, SidebarContent, SidebarGroup } from "../ui/sidebar";
import { games } from "@/constants/games";
import { SidebarMenuSection } from "./sidebar-menu-section";
import { Games, More } from "@/features/app/constants/sidebar";
import {
  CASE_TYPE_LABELS,
  CASE_TYPES,
  REWARDS_QUERY_KEYS,
} from "@/features/rewards/constants";
import { fetchInfoUser } from "@/app/rewards/api/rewards-api";
import { Loader } from "../loader";
import Image from "next/image";
import { RAKEBACK_IMAGES } from "@/app/rewards/components/case-display";

export function AppSidebar() {
  const { me, sidebarStates } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      sidebarStates: state.sidebarStates,
    })),
  );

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
    more: true,
    rewards: true,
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
      (depositCase) => (depositCase.keysAmount ?? 0) >= 0,
    ) || [];

  // const caseInfo = rewardsInfo.rakeCases[type];
  // const isClaimable =
  //   caseInfo.timer && new Date(caseInfo.timer).getTime() <= Date.now();
  // const caseLabel = CASE_TYPE_LABELS[type];

  const rewardsCases = [
    ...rakeCases.map((type) => ({
      imageUrl: RAKEBACK_IMAGES[type],
      name: CASE_TYPE_LABELS[type],
    })),
    ...depositCasesWithKeys.map((case_) => ({
      imageUrl: case_.imageUrl || "/placeholder-image.png",
      name: { id: case_.name, message: case_.name },
      data: case_,
    })),
  ];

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
          <Button variant={"flat"} className="h-9 w-full">
            <TransMacro id="sidebar.header.games">Games</TransMacro>
          </Button>
          <Button variant={"link"} className="h-9 w-full !px-3">
            <TransMacro id="sidebar.header.sports">Sports</TransMacro>
          </Button>
        </div>
      </div>
      <SidebarContent className="px-6 group-data-[collapsible=icon]:!px-2 transition-all duration-200">
        <div
          className={cn(
            "hide-scrollbar overflow-y-auto overflow-x-hidden flex flex-col gap-3",
            me && "mt-2",
          )}
        >
          <div className="w-full my-3">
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
                  <div className="flex size-full pb-4 pt-2 items-center justify-center">
                    <Loader />
                  </div>
                )}
                <div className="flex size-full flex-col last:mb-2">
                  {depositCasesWithKeys.map((case_, _index) => {
                    return (
                      <div
                        key={`deposit-${case_.id}`}
                        className="h-10 transition-all duration-200 flex items-center px-4 justify-between cursor-pointer group/section group-data-[collapsible=icon]:!px-3"
                        onClick={() => {
                          inspectRewardCaseModal.openModal({
                            ...case_,
                            inspecting: false,
                            keys: case_.keysAmount || 0,
                            isDepositCase: true,
                            depositCaseName: case_.name,
                            depositCaseImage: case_.imageUrl,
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
                          <span className="text-sm truncate font-semibold text-light-3 group-hover/section:text-light-1 transition-colors duration-150">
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
              id: "sidebar.section.more",
              message: "More",
            })}
            items={More}
            open={states.more}
            setOpen={(open) => setStates((prev) => ({ ...prev, more: open }))}
          />
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
