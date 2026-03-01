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
  useAlternative?: boolean;
}

export function InnerSidebarCollapsed({
  onRewardsClick,
  onToggleSidebar,
  pathname,
  useAlternative,
}: InnerSidebarCollapsedProps) {
  const router = useRouter();
  const Games = useMemo(() => {
    const defaultGames = getGames();
    if (useAlternative) {
      return defaultGames.filter((g) =>
        ["/battles", "/upgrader", "/cs2-cases", "/cases"].includes(g.href)
      );
    }
    return defaultGames;
  }, [useAlternative]);
  const More = useMemo(() => getMore(), []);

  return (
    <div className="flex h-full w-[var(--sidebar-close-width)] flex-col overflow-hidden">
      {/* Header */}
      <div className="flex h-[80px] w-full shrink-0 flex-col items-center justify-center border-b border-dark-1 p-2 ">
        <Button variant="link" size="icon" onClick={onToggleSidebar}>
          <SidebarIcon className="!size-4 text-light-3" />
        </Button>
      </div>

      {/* Content */}
      <div className="hide-scrollbar flex w-full flex-1 flex-col gap-2 overflow-y-auto overflow-x-hidden px-2 pb-4 pt-2">
        <div className="flex w-full flex-col items-stretch gap-1.5 rounded-[10px] bg-dark-1 p-1">
          <Button
            variant={
              !pathname?.startsWith("/sports") ? "white" : "ghost"
            }
            onClick={() => router.push("/")}
            className="!aspect-square size-auto"
            size="xs"
          >
            <LogoDice className="size-4" />
          </Button>

          {!useAlternative && (
            <Button
              variant={pathname?.startsWith("/sports") ? "white" : "ghost"}
              onClick={() => router.push("/sports")}
              className="!aspect-square size-auto"
              size="xs"
            >
              <Sports className="size-4" />
            </Button>
          )}
        </div>

        {/* Rewards */}
        <Button
          onClick={onRewardsClick}
          variant="secondary"
          size="icon"
          className="size-10"
          title="Rewards"
        >
          <GiftIcon className="size-4 text-green-5" />
        </Button>

        {/* Games */}
        {Array.isArray(Games) && Games.length > 0 && (
          <div className="relative flex flex-col gap-6 rounded-lg bg-dark-1 p-2 py-4">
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
          <div className="relative flex flex-col gap-6 rounded-lg bg-dark-1 p-2 py-4">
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
