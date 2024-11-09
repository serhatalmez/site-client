"use client";

import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Icons } from "@/constants/icons";

import { LevelArea } from "../LevelArea";

export function AppChat() {
  return (
    <SidebarProvider
      style={{
        // @ts-ignore
        "--sidebar-width": "16rem",
        "--sidebar-width-mobile": "16rem",
      }}
    >
      <Sidebar
        className="overflow-hidden !border-gray-secondary"
        collapsible="offcanvas"
        side="right"
      >
        <SidebarHeader
          className={twMerge(
            "flex h-[60px] flex-row items-center justify-between gap-2.5 border-b border-gray-secondary px-3.5",
          )}
        >
          <div className="flex-col items-center text-sm">
            <span className="text-center font-bold text-gold-main">
              GENERAL CHAT
            </span>
            <span className="flex items-center gap-2.5">
              <span className="size-2 rounded-full"></span>
              <span className="text-center text-white/80">Players: 1,242</span>
            </span>
          </div>
          <SidebarTrigger>
            <Icons.ChatToggle />
          </SidebarTrigger>
        </SidebarHeader>
        <SidebarContent className="relative flex w-full overflow-x-hidden p-[7px]">
          {/* Rain */}
          <div className="relative flex w-full flex-col">
            <div className="sticky top-0 z-10 flex h-20 max-w-full items-center justify-between overflow-hidden rounded-xl border border-gray-17 bg-gray-main/85 backdrop-blur-md">
              <div className="ml-2 flex items-center gap-[11px]">
                <Icons.Coin className="size-9" />
                <span className="flex flex-col font-normal">
                  <span className="text-sm text-white">1,723.44</span>
                  <span className="text-xs text-white/50">Rain pool</span>
                </span>
              </div>
              <div className="mr-2 flex items-center gap-[13px]">
                <Button variant="secondary" className="size-8">
                  <Icons.TipRain />
                </Button>
                <Button
                  variant="spriteSecondary"
                  shadows="gold"
                  className="h-8 w-[60px]"
                >
                  Join
                </Button>
              </div>
              <span className="absolute bottom-0 h-px w-full bg-primary"></span>
            </div>
            {/* Messages */}
            <div className="flex flex-col">
              {Array.from({ length: 25 }).map((_, index) => (
                <div
                  key={index}
                  className="flex flex-col gap-2.5 border-b border-b-[#1A1A1A] px-3 py-[18px]"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="size-10 rounded-full bg-gray-17"></div>
                    <span>Username</span>
                    <LevelArea level={1} />
                  </div>
                  <div className="flex pl-4 text-white/80">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}
