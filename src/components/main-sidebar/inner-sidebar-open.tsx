"use client";

import {
  getGames,
  getMore,
  getSidebarEvents,
} from "@/features/app/constants/sidebar-dynamic";
import type { DailyCaseRiskType } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { DAILY_CASE_IMAGES } from "@/features/rewards/constants";
import { useModal } from "@/hooks/useModal";
import GiftIcon from "@/icons/gift_filled.svg";
import LogoDice from "@/icons/logo_dice.svg";
import SidebarIcon from "@/icons/sidebar.svg";
import Sports from "@/icons/sports.svg";
import { cn } from "@/lib/utils";
import { defineMessage } from "@lingui/core/macro";
import { Trans as TransMacro } from "@lingui/react/macro";
import { Key } from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import React, { useMemo, useState } from "react";

import { Button } from "../ui/button";

import { fetchInfoUser } from "@/features/rewards/domain";
import { useQuery } from "@tanstack/react-query";
import { Loader } from "../loader";
import EventCardNew from "./event-card-new";
import { SidebarMenuSection } from "./sidebar-menu-section";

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
  onDailyClaimMutation: (riskType: DailyCaseRiskType) => void;
  onRankCaseViewMutation: (caseId: number, keysAmount: number) => void;
  onToggleSidebar: () => void;
  pathname: string;
  useAlternative?: boolean;
}

export function InnerSidebarOpen({
  onDailyClaimMutation,
  onRankCaseViewMutation,
  onToggleSidebar,
  pathname,
  useAlternative,
}: InnerSidebarOpenProps) {
  const router = useRouter();

  const Games = useMemo(() => {
    const defaultGames = getGames();
    if (useAlternative) {
      return defaultGames.filter((g) =>
        ["/battles", "/upgrader", "/cs2-cases", "/cases"].includes(g.href),
      );
    }
    return defaultGames;
  }, [useAlternative]);
  const More = useMemo(() => getMore(), []);
  const sidebarEventsConfig = useMemo(() => getSidebarEvents(), []);

  const [states, setStates] = useState({
    games: true,
    platform: true,
    rewards: false,
  });

  const { data: userInfo, isLoading } = useQuery({
    queryKey: ["userInfo"],
    queryFn: fetchInfoUser,
    refetchOnWindowFocus: true,
  });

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
    // Bonus cases
    if (userInfo?.data?.bonusCases && userInfo.data.bonusCases.length > 0) {
      userInfo.data.bonusCases.forEach((bonusCase) => {
        if (!bonusCase.keysAmount || bonusCase.keysAmount <= 0) return;
        cases.push({
          id: `bonus-${bonusCase.case.id}`,
          type: "bonus",
          caseId: bonusCase.case.id,
          name: bonusCase.case.name,
          imageUrl: bonusCase.case.imageUrl,
          keysAmount: bonusCase.keysAmount || 0,
        });
      });
    }

    return cases;
  }, [userInfo]);

  const handleCaseClick = (rewardsCase: RewardsCase) => {
    if (rewardsCase.type === "daily") {
      onDailyClaimMutation(rewardsCase.riskType!);
    } else {
      onRankCaseViewMutation(rewardsCase.caseId, rewardsCase.keysAmount);
    }
  };

  return (
    <div className="flex w-(--sidebar-open-width) flex-col overflow-hidden">
      {/* Header */}
      <div
        className={cn(
          "flex h-[80px] flex-row items-center justify-between gap-3 px-4 border-b border-dark-1 w-full shrink-0",
          "transition-all duration-200",
        )}
      >
        <Button
          variant="link"
          size="icon"
          onClick={onToggleSidebar}
          className="ml-1 max-lg:hidden lg:block"
        >
          <SidebarIcon className="size-4! text-light-3" />
        </Button>

        <div className="flex w-full flex-nowrap gap-1 overflow-hidden rounded-[10px] bg-dark-1 p-1">
          <Button
            variant={!pathname?.startsWith("/sports") ? "white" : "ghost"}
            onClick={() => router.push("/")}
            className="h-10 flex-1 gap-1.5 rounded-lg text-xs font-semibold"
            size="xs"
          >
            {useAlternative ? (
              <TransMacro id="sidebar.header.games">Games</TransMacro>
            ) : (
              <TransMacro id="sidebar.header.casino">Casino</TransMacro>
            )}
          </Button>

          {!useAlternative && (
            <Button
              variant={pathname?.startsWith("/sports") ? "white" : "ghost"}
              onClick={() => router.push("/sports")}
              className="h-10 flex-1 gap-1.5 rounded-lg text-xs font-semibold"
              size="xs"
            >
              <TransMacro id="sidebar.header.sports">Sports</TransMacro>
            </Button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="hide-scrollbar flex flex-1 flex-col gap-2 overflow-y-auto overflow-x-hidden p-4">
        <SidebarMenuSection
          title={
            <div className="flex items-center gap-2 overflow-hidden">
              <GiftIcon className="size-4 text-green-5" />
              <span className="capitalize text-green-5">
                <TransMacro id="navbar.rewards">Rewards</TransMacro>
              </span>
            </div>
          }
          items={
            <div>
              {allRewardsCases.length > 0 && (
                <div className="flex flex-col gap-4 last:mb-3">
                  {allRewardsCases.map((rewardsCase) => (
                    <div
                      key={rewardsCase.id}
                      className="group/section flex cursor-pointer items-center justify-between px-4 transition-all duration-200 hover:text-light-1"
                      onClick={() => handleCaseClick(rewardsCase)}
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <Image
                          src={rewardsCase.imageUrl}
                          alt={rewardsCase.name}
                          width={24}
                          height={24}
                          className="shrink-0 object-contain"
                        />
                        <span className="truncate text-sm font-semibold text-light-3 transition-colors duration-150 group-hover/section:text-light-1">
                          {rewardsCase.name}
                        </span>
                      </div>

                      {rewardsCase.keysAmount > 0 && (
                        <div className="flex shrink-0 items-center gap-1">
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
