"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Icons } from "@/constants/icons";

import { Button } from "../ui/button";
// Menu items
const items = [
  {
    title: "Roulette",
    url: "/roulette",
    icon: {
      white: Icons.RouletteWhite,
      gold: Icons.RouletteGold,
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
    title: "Battles",
    url: "/battles",
    icon: {
      white: Icons.BattlesWhite,
      gold: Icons.BattlesGold,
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
  return (
    <Sidebar className="border-gray-secondary" collapsible="icon">
      <SidebarHeader className="flex h-[80px] flex-row items-center justify-between gap-2.5 border-b border-gray-secondary px-4">
        <SidebarTrigger />
        <div className="flex w-full justify-between gap-1.5">
          <Button variant="secondary">Events</Button>
          <Button className="w-full" shadows="gold" variant="sprite">
            Games
          </Button>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup className="h-auto">
          <SidebarMenu>
            {items.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild size="lg">
                  <a href={item.url}>
                    <item.icon.white />

                    <span>{item.title}</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
          <SidebarSeparator className="my-4" />
          <SidebarMenu>
            {divided_items.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild size="lg">
                  <a href={item.url}>
                    <div className="flex size-6 items-center justify-center">
                      <item.icon.white />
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
