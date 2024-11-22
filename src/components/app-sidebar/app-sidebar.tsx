"use client";

import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Icons } from "@/constants/icons";
import { useAppContext } from "@/contexts/AppContext";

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
    title: "Cases",
    url: "/cases",
    icon: Icons.CaseIcon,
  },
  {
    title: "Battles",
    url: "/battles",
    icon: Icons.Battles,
  },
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
  const { tabsState, setTabsState } = useAppContext();

  const [activeURL, setActiveURL] = useState("");
  useEffect(() => {
    setActiveURL(window.location.pathname);
  }, []);

  const handleSidebarChange = (state: boolean) => {
    setTabsState("sidebar", state);
  };

  return (
    <SidebarProvider
      open={tabsState.sidebar}
      onOpenChange={handleSidebarChange}
    >
      <Sidebar
        className="overflow-hidden !border-gray-secondary"
        collapsible="icon"
      >
        <SidebarHeader
          className={twMerge(
            "flex h-[60px] flex-row items-center justify-between gap-2.5 border-b border-gray-secondary px-2",
          )}
        >
          <SidebarTrigger />
          <div className="flex w-full justify-between gap-1.5">
            <Button
              className="w-full"
              shadows="gold"
              variant="sprite"
              size={"sm"}
            >
              Games
            </Button>
            <Button
              className="w-full hover:bg-gray-secondary/40"
              variant="secondary"
              size={"sm"}
            >
              Events
            </Button>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            {/* <SidebarMenu className="flex flex-row items-center">
              <LevelArea level={1} size={"sidebar"} className="w-full" />
              <span className="!w-auto">dog;a</span>
            </SidebarMenu>

            <SidebarSeparator className="my-4" /> */}

            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    isActive={item.url === activeURL}
                    asChild
                    size="lg"
                  >
                    <a href={item.url}>
                      <item.icon />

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
                  <SidebarMenuButton
                    asChild
                    isActive={item.url === activeURL}
                    size="lg"
                  >
                    <a href={item.url}>
                      <item.icon />

                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}
