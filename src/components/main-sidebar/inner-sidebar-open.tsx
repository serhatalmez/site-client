"use client";

import type { DailyCaseRiskType } from "@/features/battles/types";
import {
  getGames,
  getMore,
  getSidebarEvents,
} from "@/features/app/constants/sidebar-dynamic";
import { EModalType } from "@/features/modal/types";
import { DAILY_CASE_IMAGES } from "@/features/rewards/constants";
import { useModal } from "@/hooks/useModal";
import GiftIcon from "@/icons/gift_filled.svg";
import SidebarIcon from "@/icons/sidebar.svg";
import LogoDice from "@/icons/logo_dice.svg";
import Sports from "@/icons/sports.svg";
import { cn } from "@/lib/utils";
import { defineMessage } from "@lingui/core/macro";
import { Trans as TransMacro } from "@lingui/react/macro";
import { Key } from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import React, { useMemo, useState } from "react";

import { Button } from "../ui/button";

import { Loader } from "../loader";
import { SidebarMenuSection } from "./sidebar-menu-section";
import EventCardNew from "./event-card-new";
import { useFetchInfoUser } from "@/features/rewards/hooks/useFetchInfoUser";

interface RewardsCase {
  id: string;
  type: "daily" | "bonus" | "level";
  caseId: number;
  name: string;
  imageUrl: string;
  keysAmount: number;
  riskType?: DailyCaseRiskType;
}

interface InnerSidebarOpenProps {
  me: any;
  onDailyClaimMutation: (riskType: DailyCaseRiskType) => void;
  onRankCaseViewMutation: (caseId: number, keysAmount: number) => void;
  onToggleSidebar: () => void;
  pathname: string;
}

export function InnerSidebarOpen({
  me,
  onDailyClaimMutation,
  onRankCaseViewMutation,
  onToggleSidebar,
  pathname,
}: InnerSidebarOpenProps) {
  const router = useRouter();
  const { data: rewardsResponse, isLoading } = useFetchInfoUser(!!me);

  const Games = useMemo(() => getGames(), []);
  const More = useMemo(() => getMore(), []);
  const sidebarEventsConfig = useMemo(() => getSidebarEvents(), []);

  const [states, setStates] = useState({
    games: true,
    platform: true,
    rewards: false,
  });

  const inspectRewardCaseModal = useModal(EModalType.INSPECT_REWARD_CASE);

  // Merge all reward cases into a single array
  const allRewardsCases = useMemo((): RewardsCase[] => {
    const cases: RewardsCase[] = [];

    // Daily cases
    (["low", "medium", "high"] as DailyCaseRiskType[]).forEach((type) => {
      cases.push({
        id: `daily-${type}`,
        type: "daily",
        caseId: -1,
        name: `${type.charAt(0).toUpperCase() + type.slice(1)} Risk Case`,
        imageUrl: DAILY_CASE_IMAGES[type],
        keysAmount: 0,
        riskType: type,
      });
    });

    // Bonus cases with keys
    rewardsResponse?.data?.bonusCases?.forEach((bonusCase: any) => {
      if ((bonusCase.keysAmount ?? 0) > 0) {
        cases.push({
          id: `bonus-${bonusCase.case.id}`,
          type: "bonus",
          caseId: bonusCase.case.id,
          name: bonusCase.case.name,
          imageUrl: bonusCase.case.imageUrl || "/placeholder-image.png",
          keysAmount: bonusCase.keysAmount,
        });
      }
    });

    // Level cases with keys
    rewardsResponse?.data?.levelCases?.forEach((levelCase: any) => {
      if ((levelCase.keysAmount ?? 0) > 0) {
        cases.push({
          id: `level-${levelCase.case.id}`,
          type: "level",
          caseId: levelCase.case.id,
          name: levelCase.case.name,
          imageUrl: levelCase.case.imageUrl || "/placeholder-image.png",
          keysAmount: levelCase.keysAmount,
        });
      }
    });

    return cases;
  }, [rewardsResponse]);

  const handleCaseClick = (rewardsCase: RewardsCase) => {
    if (rewardsCase.type === "daily") {
      onDailyClaimMutation(rewardsCase.riskType!);
    } else {
      onRankCaseViewMutation(rewardsCase.caseId, rewardsCase.keysAmount);
    }
  };

  return (
    <div className="flex flex-col overflow-hidden w-[var(--sidebar-open-width)]">
      {/* Header */}
      <div
        className={cn(
          "flex h-[80px] flex-row items-center justify-between gap-3 px-4 border-b border-dark-1 w-full flex-shrink-0",
          "transition-all duration-200",
        )}
      >
        <Button
          variant="link"
          size="icon"
          onClick={onToggleSidebar}
          className="ml-1 max-lg:hidden lg:block"
        >
          <SidebarIcon className="!size-4 text-light-3" />
        </Button>

        <div className="flex w-full flex-nowrap gap-1 overflow-hidden rounded-[10px] bg-dark-1 p-1">
          <Button
            variant={
              !pathname?.startsWith("/match-betting") ? "white" : "ghost"
            }
            onClick={() => router.push("/")}
            className="h-10 gap-1.5 rounded-lg font-semibold text-xs flex-1"
            size="xs"
          >
            <TransMacro id="sidebar.header.casino">Casino</TransMacro>
          </Button>

          <Button
            variant={pathname?.startsWith("/match-betting") ? "white" : "ghost"}
            onClick={() => router.push("/match-betting")}
            className="h-10 gap-1.5 rounded-lg font-semibold text-xs flex-1"
            size="xs"
          >
            <TransMacro id="sidebar.header.sports">Sports</TransMacro>
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="hide-scrollbar overflow-y-auto overflow-x-hidden flex flex-col gap-2 pb-4 px-4 pt-4 flex-1">
        <SidebarMenuSection
          title={
            <div className="flex items-center gap-2 overflow-hidden">
              <GiftIcon className="size-4 text-green-5" />
              <span className="text-green-5 capitalize">
                <TransMacro id="navbar.rewards">Rewards</TransMacro>
              </span>
            </div>
          }
          items={
            <div>
              {isLoading && (
                <div className="flex size-full items-center justify-center py-4">
                  <Loader />
                </div>
              )}
              {!isLoading && allRewardsCases.length > 0 && (
                <div className="flex flex-col gap-3 last:mb-3">
                  {allRewardsCases.map((rewardsCase) => (
                    <div
                      key={rewardsCase.id}
                      className="group/section flex cursor-pointer items-center justify-between px-4 transition-all duration-200 hover:text-light-1"
                      onClick={() => handleCaseClick(rewardsCase)}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Image
                          src={rewardsCase.imageUrl}
                          alt={rewardsCase.name}
                          width={24}
                          height={24}
                          className="object-contain flex-shrink-0"
                        />
                        <span className="truncate text-sm font-semibold text-light-3 transition-colors duration-150 group-hover/section:text-light-1">
                          {rewardsCase.name}
                        </span>
                      </div>

                      {rewardsCase.keysAmount > 0 && (
                        <div className="flex items-center gap-1 flex-shrink-0">
                          <Key className="size-3 text-primary" />
                          <span className="text-xs font-bold text-primary">
                            {rewardsCase.keysAmount}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          }
          open={states.rewards}
          setOpen={(open) => setStates((prev) => ({ ...prev, rewards: open }))}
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
          setOpen={(open) => setStates((prev) => ({ ...prev, games: open }))}
        />

        {sidebarEventsConfig.raffle && (
          <EventCardNew
            route={sidebarEventsConfig.raffle.raffleRoute}
            icon={sidebarEventsConfig.raffle.raffleIcon}
            background={sidebarEventsConfig.raffle.raffleBackground}
            enterButtonVariant="red"
            size="default"
          />
        )}

        <SidebarMenuSection
          title={defineMessage({
            id: "sidebar.section.platform",
            message: "Platform",
          })}
          items={More}
          open={states.platform}
          setOpen={(open) => setStates((prev) => ({ ...prev, platform: open }))}
        />
      </div>
    </div>
  );
}
