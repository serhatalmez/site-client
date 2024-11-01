"use client";
import { Calendar, Home, Inbox, Search, Settings } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "../ui/button";

import Image from "next/image";
import { Icons } from "@/constants/icons";
import { useState } from "react";
// Menu items
const items = [
  {
    title: "Battles",
    url: "/battles",
    icon: {
      white: Icons.BattlesWhite,
      gold: Icons.BattlesGold,
    },
  },
  {
    title: "Plinko",
    url: "/plinko",
    icon: {
      white: Icons.PlinkoWhite,
      gold: Icons.PlinkoGold,
    },
  },
  {
    title: "Crash",
    url: "/crash",
    icon: {
      white: Icons.CrashWhite,
      gold: Icons.CrashGold,
    },
  },
  {
    title: "Roulette",
    url: "/roulette",
    icon: {
      white: Icons.RouletteWhite,
      gold: Icons.RouletteGold,
    },
  },
  // {
  //   title: "Poker",
  //   url: "/poker",
  //   icon: {
  //     white: Icons.PokerWhite,
  //     gold: Icons.PokerGold,
  //   },
  // },
];

const divided_items = [
  {
    title: "Affiliates",
    url: "/affiliates",
    icon: {
      white: Icons.LinkWhite,
      gold: Icons.LinkGold,
    },
  },
  {
    title: "Rewards",
    url: "/rewards",
    icon: {
      white: Icons.RewardsWhite,
      gold: Icons.RewardsGold,
    },
  },
  {
    title: "Leaderboard",
    url: "/leaderboard",
    icon: {
      white: Icons.LeaderboardWhite,
      gold: Icons.LeaderboardGold,
    },
  },
];

export function AppSidebar() {
  const [hoveredItems, setHoveredItems] = useState<string[]>([]);

  return (
    <Sidebar className="border-gray-secondary" collapsible="icon">
      <SidebarHeader className="px-4 flex flex-row justify-between items-center gap-2.5 border-b border-gray-secondary h-[80px]">
        <SidebarTrigger />
        <div className="w-full flex justify-between gap-1.5">
          <Button className="w-full" shadows={"gold"} variant={"sprite"}>
            Games
          </Button>
          <Button variant="secondary">Events</Button>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup className="h-auto">
          <SidebarMenu>
            {items.map((item) => (
              <SidebarMenuItem
                key={item.title}
                onMouseEnter={() =>
                  setHoveredItems([...hoveredItems, item.title])
                }
                onMouseLeave={() =>
                  setHoveredItems(hoveredItems.filter((i) => i !== item.title))
                }
              >
                <SidebarMenuButton asChild size={"lg"}>
                  <a href={item.url}>
                    <div className="w-6 h-6 flex justify-center items-center">
                      {hoveredItems.includes(item.title) ? (
                        <item.icon.gold />
                      ) : (
                        <item.icon.white />
                      )}
                    </div>
                    <span>{item.title}</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
          <SidebarSeparator className="my-4" />
          <SidebarMenu>
            {divided_items.map((item) => (
              <SidebarMenuItem
                key={item.title}
                onMouseEnter={() =>
                  setHoveredItems([...hoveredItems, item.title])
                }
                onMouseLeave={() =>
                  setHoveredItems(hoveredItems.filter((i) => i !== item.title))
                }
              >
                <SidebarMenuButton asChild size={"lg"}>
                  <a href={item.url}>
                    <div className="w-6 h-6 flex justify-center items-center">
                      {hoveredItems.includes(item.title) ? (
                        <item.icon.gold />
                      ) : (
                        <item.icon.white />
                      )}
                    </div>
                    <span>{item.title}</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      {/* <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent> */}
    </Sidebar>
  );
}
