"use client";

import {
  getGames,
  getMore,
  getSidebarEvents,
} from "@/features/app/constants/sidebar-dynamic";
import SidebarIcon from "@/icons/sidebar.svg";
import LogoDice from "@/icons/logo_dice.svg";
import Sports from "@/icons/sports.svg";
import GiftIcon from "@/icons/gift_filled.svg";
import { cn } from "@/lib/utils";
import { Trans as TransMacro } from "@lingui/react/macro";
import { usePathname, useRouter } from "next/navigation";
import React, { useMemo } from "react";

import { Button } from "../ui/button";
import type { SidebarMenuItemType } from "@/features/app/types/sidebar";

interface InnerSidebarCollapsedProps {
  onRewardsClick: () => void;
  onToggleSidebar: () => void;
  pathname: string;
}

export function InnerSidebarCollapsed({
  onRewardsClick,
  onToggleSidebar,
  pathname,
}: InnerSidebarCollapsedProps) {
  const router = useRouter();
  const Games = useMemo(() => getGames(), []);
  const More = useMemo(() => getMore(), []);

  return (
    <div
      className="flex flex-col h-full overflow-hidden"
      style={{ width: "3.55rem" }}
    >
      {/* Header */}
      <div className="flex h-[80px] w-full flex-col items-center justify-center p-2 flex-shrink-0 border-b border-dark-1 ">
        <Button variant="link" size="icon" onClick={onToggleSidebar}>
          <SidebarIcon className="!size-4 text-light-3" />
        </Button>
      </div>

      {/* Content */}
      <div className="hide-scrollbar overflow-y-auto overflow-x-hidden flex flex-col gap-2 pb-4 w-full pt-2 px-2 flex-1">
        <div className="flex flex-col items-stretch gap-1.5 w-full bg-dark-1 rounded-[10px] p-1">
          <Button
            variant={
              !pathname?.startsWith("/match-betting") ? "white" : "ghost"
            }
            onClick={() => router.push("/")}
            className="w-auto h-auto !aspect-square"
            size="xs"
          >
            <LogoDice className="size-4" />
          </Button>

          <Button
            variant={pathname?.startsWith("/match-betting") ? "white" : "ghost"}
            onClick={() => router.push("/match-betting")}
            className="w-auto h-auto !aspect-square"
            size="xs"
          >
            <Sports className="size-4" />
          </Button>
        </div>

        {/* Rewards */}
        <Button
          onClick={onRewardsClick}
          variant="secondary"
          size="icon"
          className="w-10 h-10"
          title="Rewards"
        >
          <GiftIcon className="size-4 text-green-5" />
        </Button>

        {/* Games */}
        {Array.isArray(Games) && Games.length > 0 && (
          <div className="relative rounded-lg bg-dark-1 flex flex-col gap-6 p-2 py-4">
            {Games.map((game: SidebarMenuItemType) => (
              <Button
                key={game.href}
                variant="link"
                onClick={() => router.push(game.href)}
                className={cn(pathname === game.href && "text-white")}
                title={typeof game.name === "string" ? game.name : ""}
              >
                {game.icon && <game.icon className="size-4" />}
              </Button>
            ))}
          </div>
        )}

        {/* Platform */}
        {Array.isArray(More) && More.length > 0 && (
          <div className="relative rounded-lg bg-dark-1 flex flex-col gap-6 p-2 py-4">
            {More.map((item: SidebarMenuItemType) => (
              <Button
                key={item.href}
                variant="link"
                size="icon"
                onClick={() => router.push(item.href)}
                className={cn(pathname === item.href && "text-white")}
                title={typeof item.name === "string" ? item.name : ""}
              >
                {item.icon && <item.icon className="size-4" />}
              </Button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
