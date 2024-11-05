"use client";

import { twMerge } from "tailwind-merge";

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
    icon: Icons.Roulette,
  },
  {
    title: "Plinko",
    url: "/plinko",
    icon: Icons.Plinko,
  },
  {
    title: "Battles",
    url: "/battles",
    icon: Icons.Battles,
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
    icon: Icons.Link,
  },
  {
    title: "Rewards",
    url: "/rewards",
    icon: Icons.Rewards,
  },
  {
    title: "Leaderboard",
    url: "/leaderboard",
    icon: Icons.Leaderboard,
  },
];

export function AppSidebar() {
  return (
    <Sidebar
      className="overflow-hidden !border-gray-secondary"
      collapsible="icon"
    >
      <SidebarHeader
        className={twMerge(
          "flex h-[80px] flex-row items-center justify-between gap-2.5 border-b border-gray-secondary px-4",
          "group-data-[collapsible=icon]:px-1",
        )}
      >
        <SidebarTrigger />
        <div className="flex w-full justify-between gap-1.5">
          <Button className="w-full" shadows="gold" variant="sprite">
            Games
          </Button>
          <Button className="hover:bg-gray-secondary/40" variant="secondary">
            Events
          </Button>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup className="h-auto">
          <SidebarMenu>
            {items.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild size="lg">
                  <a
                    href={item.url}
                    className="group-data-[collapsible=icon]:justify-center"
                  >
                    <item.icon />

                    <span className="group-data-[collapsible=icon]:hidden">
                      {item.title}
                    </span>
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
                  <a
                    href={item.url}
                    className="group-data-[collapsible=icon]:justify-center"
                  >
                    <item.icon />

                    <span className="group-data-[collapsible=icon]:hidden">
                      {item.title}
                    </span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
