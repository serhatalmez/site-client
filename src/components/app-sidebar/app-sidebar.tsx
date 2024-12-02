"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

import IntercomWrapper from "@/app/intercomWrapper/intercomWrapper";
import { Event } from "@/components/Modals/Event"; // Add this import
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
import { useLeaderboardContext } from "@/contexts/LeaderBoardContext";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

import { KYC } from "../Modals/KYC";
import { RedeemAffiliate } from "../Modals/RedeemAffiliate";
import { SelfBan } from "../Modals/SelfBan";
import { XPBreakdown } from "../Modals/XPBreakdown";
import { Button } from "../ui/button";
import { EventCard } from "../ui/eventCard";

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
    icon: Icons.Cases,
  },
  {
    title: "Battles",
    url: "/battles",
    icon: Icons.Battles,
  },
  {
    title: "Coinflip",
    url: "/coinflip",
    icon: Icons.Coinflip,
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
  {
    title: "Advent Calendar",
    url: "/advent",
    icon: Icons.Calendar,
  },
];

export function AppSidebar() {
  const { tabsState, setTabsState } = useAppContext();
  const { toggleModal } = useModalContext();
  const pathname = usePathname();

  const handleActiveView = (view: string) => {
    setActiveView(view);
    if (view === "games") return;
    fetchRaffleBoard();
    fetchRegularLeaderboard();
  };
  const [activeView, setActiveView] = useState("games");
  useEffect(() => {
    setActiveURL(pathname);
  }, [pathname]);

  const [activeURL, setActiveURL] = useState("");

  const {
    raffleEndDate,
    leaderboardEndDate,
    fetchRaffleBoard,
    fetchRegularLeaderboard,
  } = useLeaderboardContext();

  const handleSidebarChange = (state: boolean) => {
    setTabsState("sidebar", state);
  };

  return (
    <SidebarProvider
      open={tabsState.sidebar}
      onOpenChange={handleSidebarChange}
    >
      <Event /> {/* Add the Event modal here */}
      <RedeemAffiliate /> {/* Add the RedeemAffiliate modal here */}
      <XPBreakdown /> {/* Add the XPBreakdown modal here */}
      <SelfBan /> {/* Add the SelfBan modal here */}
      <KYC /> {/* Add the KYC modal here */}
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
              className={twMerge(
                "w-full",
                activeView === "games"
                  ? "shadows-gold"
                  : "hover:bg-gray-secondary/40",
              )}
              variant={activeView === "games" ? "sprite" : "secondary"}
              size="sm"
              onClick={() => handleActiveView("games")}
            >
              Games
            </Button>
            <Button
              className={twMerge(
                "w-full",
                activeView === "events"
                  ? "shadows-gold"
                  : "hover:bg-gray-secondary/40",
              )}
              variant={activeView === "events" ? "sprite" : "secondary"}
              size="sm"
              onClick={() => handleActiveView("events")}
            >
              Events
            </Button>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            {activeView === "games" && (
              <>
                <SidebarMenu>
                  {items.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        isActive={
                          activeURL.startsWith(item.url) ||
                          (item.url === "/roulette" && activeURL === "/")
                        }
                        asChild
                        size="lg"
                        tooltip={item.title}
                      >
                        <Link href={item.url}>
                          <item.icon />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>

                <SidebarSeparator className="my-4" />

                <SidebarMenu>
                  {divided_items.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        isActive={item.url === activeURL}
                        asChild
                        size="lg"
                        tooltip={item.title}
                      >
                        <Link href={item.url}>
                          <item.icon />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </>
            )}

            {activeView === "events" && (
              <div className="hidden group-data-[state=expanded]:block">
                <span className="px-2 py-1 text-sm text-white">Events</span>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <EventCard
                      eventdata={{
                        title: "Goldrush",
                        description: "Figma designer is stupid as fuck",
                        endDate: "2024-11-31T23:59:59Z",
                        items: {
                          "Gold Nugget":
                            "Win $20,000 if you're the first to reach level 100.",
                        },
                        link: "/",
                      }}
                    />
                    <EventCard
                      eventdata={{
                        title: "Weekly Leaderboard",
                        description: "Bet and win to climb the leaderboard",
                        endDate: leaderboardEndDate,
                        items: {
                          Prize:
                            "Win a share of $10,000 in the weekly leaderboard.",
                          Rules: "You must be KYC verified to participate.",
                        },
                        link: "/leaderboard",
                      }}
                    />
                    <EventCard
                      eventdata={{
                        title: "Weekly Raffle",
                        description: "Bet and win tickets to the raffle",
                        endDate: raffleEndDate,
                        items: {
                          Prize: "Win a share of $10,000 in the weekly raffle.",
                          Rules: "You must be KYC verified to participate.",
                        },
                        link: "/leaderboard",
                      }}
                    />
                    <EventCard
                      eventdata={{
                        title: "Christmas Event",
                        description: "Celebrate Christmas with us",
                        endDate: "2024-12-31T23:59:59Z",
                        items: {
                          "15k Coins Leaderboard":
                            "Win a share of 15,000 coins in the weekly leaderboard.",
                          "Advent Calendar":
                            "Open a door in the advent calendar every day to win prizes.",
                          "Christmas Inspired Cases":
                            "Open cases with Christmas themes.",
                          "Snowball Raffle Leaderboard":
                            "Win a share of 5,000 coins in the weekly raffle.",
                        },
                        link: "/advent",
                      }}
                    />
                  </SidebarMenuItem>
                  {/* Add more EventCards here as needed */}
                </SidebarMenu>
              </div>
            )}
            {activeView === "games" && (
              <>
                <SidebarSeparator className="my-4" />
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      size="lg"
                      onClick={() =>
                        toggleModal(EModalType.VAULT, "open", { amount: "20" })
                      }
                      tooltip="Vault"
                    >
                      <span>
                        <Icons.Vault />
                        <span>Vault</span>
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      size="lg"
                      onClick={() =>
                        toggleModal(EModalType.REDEEM_AFFILIATE, "open", {
                          code: "",
                        })
                      }
                      tooltip="Redeem Code"
                    >
                      <span>
                        <Icons.RedeemCode />
                        <span>Redeem Code</span>
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <IntercomWrapper />
                  </SidebarMenuItem>
                </SidebarMenu>
              </>
            )}
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}
