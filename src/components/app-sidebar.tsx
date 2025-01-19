"use client";

import { Crisp } from "crisp-sdk-web";
import { HeadphoneOff, Headset } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { Event } from "@/components/modals/event";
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
import { useLeaderboardContext } from "@/contexts/LeaderBoardContext";
import { EModalType } from "@/contexts/ModalContext";
import { useAppStore } from "@/features/app/store";
import { useModal } from "@/hooks/useModal";

import { EventCard } from "./event-card";
import { BigWin } from "./modals/big-win";
import { BlockModal } from "./modals/BlockModal";
import { CaseInspector } from "./modals/case-inspector";
import { EnableTwoFactor } from "./modals/enable-two-factor";
import { KYC } from "./modals/kyc";
import { MuteModal } from "./modals/mute-user";
import { OtherProfile } from "./modals/other-profile";
import { RedeemAffiliate } from "./modals/reedem-affiliate";
import { SelfBan } from "./modals/self-ban";
import { TipModal } from "./modals/TipModal";
import { VerifyTwoFactor } from "./modals/verify-two-factor";
import { XPBreakdown } from "./modals/xp-breakdown";
import { Button } from "./ui/button";
import { useIsMobile } from "@/features/app/hooks/useMobile";

const items = [
  {
    title: "Spin",
    url: "/spin",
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
];

export function AppSidebar() {
  const { tabsState, setTabsState, me, isMobile} = useAppStore(
    useShallow((state) => ({
      tabsState: state.tabsState,
      setTabsState: state.setTabsState,
      me: state.me,
      isMobile: state.isMobile
    })),
  );

  const reedemAffiliateModal = useModal(EModalType.REDEEM_AFFILIATE);
  const vaultModal = useModal(EModalType.VAULT);

  const pathname = usePathname();

  const handleActiveView = (view: string) => {
    setActiveView(view);
    if (view === "games") return;
    fetchTicketInfo();
    fetchRegularLeaderboard();
  };
  const [activeView, setActiveView] = useState("games");
  useEffect(() => {
    setActiveURL(pathname);

    return () => {
      Crisp.message.offMessageReceived();
    }
  }, [pathname]);

  const [activeURL, setActiveURL] = useState("");

  const {
    leaderboardEndDate,
    raffleEndDate,
    fetchTicketInfo,
    fetchRegularLeaderboard,
  } = useLeaderboardContext();

  const handleSidebarChange = (state: boolean) => {
    // console.log("sidebar state", tabsState, state);
    setTabsState("sidebar", state);
  };
  const [count, setCount] = useState(0);


  Crisp.message.onMessageReceived(() => {
    setCount(Crisp.chat.unreadCount());
  });

  Crisp.session.onLoaded(() => {
    setTimeout(() => {
      setCount(Crisp.chat.unreadCount());
    }, 100);
  } );

  const [crispOpen, setCrispOpen] = useState(false);


  Crisp.chat.onChatClosed(() => {
    setCrispOpen(false);
  })

  

  const handleCrispToggle = () => {
    if (crispOpen) {
      Crisp.chat.hide();
      setCrispOpen(false);
    } else {
      Crisp.chat.show();
      Crisp.chat.open();
      setCrispOpen(true);
      setCount(0);
    }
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
      <BigWin /> {/* Add the BigWin modal here */}
      <OtherProfile /> {/* Add the OtherProfile modal here */}
      <MuteModal /> {/* Add the MuteModal modal here */}
      <TipModal /> {/* Add the TipModal modal here */}
      <BlockModal /> {/* Add the BlockModal modal here */}
      <CaseInspector /> {/* Add the CaseInspector modal here */}
      <EnableTwoFactor /> {/* Add the EnableTwoFactor modal here */}
      <VerifyTwoFactor /> {/* Add the VerifyTwoFactor modal here */}
      <Sidebar
        className="overflow-hidden !border-gray-secondary !shadow-sidebarbox"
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
              className={twMerge("w-full")}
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
                    <SidebarMenuItem key={item.title}
                    onClick={() => isMobile ? setTabsState("sidebar", false) : null}
                    >
                      <SidebarMenuButton
                        isActive={
                          activeURL.startsWith(item.url) ||
                          (item.url === "/roulette" && activeURL === "/")
                        }
                        asChild
                        size="lg"
                        tooltip={item.title}
                      >
                        <Link
                          href={item.url}
                          className="flex items-center gap-2"
                        >
                          <item.icon className="size-5" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>

                <SidebarSeparator className="my-4" />

                <SidebarMenu>
                  {divided_items.map((item) => (
                    <SidebarMenuItem key={item.title}
                    onClick={() => isMobile ? setTabsState("sidebar", false) : null}>
                      <SidebarMenuButton
                        isActive={item.url === activeURL}
                        asChild
                        size="lg"
                        tooltip={item.title}
                      >
                        <Link
                          href={item.url}
                          className="flex items-center gap-2"
                        >
                          <item.icon className="size-5" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </>
            )}

            {activeView === "events" && (
              <div className="block group-data-[state=expanded]:block md:hidden">
                <span className="px-2 py-1 text-sm text-white">Events</span>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <EventCard
                      eventData={{
                        title: "Weekly Leaderboard",
                        description: "Bet and win to climb the leaderboard",
                        endDate: leaderboardEndDate,
                        items: {
                          Prize:
                            "Win a share of 5,000 gold in the weekly leaderboard.",
                        },
                        link: "/leaderboard",
                      }}
                    />
                    <EventCard
                      eventData={{
                        title: "Weekly Raffle",
                        description: "Bet and win tickets to the raffle",
                        endDate: raffleEndDate,
                        items: {
                          Prize:
                            "Win a share of 500 gold in the weekly raffle.",
                        },
                        link: "/leaderboard",
                      }}
                    />
                  </SidebarMenuItem>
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
                      onClick={() => {
                        if (!me) return toast.error("You must be logged in");
                        vaultModal.openModal({ amount: "20" });
                        isMobile ? setTabsState("sidebar", false) : null
                      }}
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
                      onClick={() => {
                        if (!me) return toast.error("You must be logged in");
                        reedemAffiliateModal.openModal({ code: "" });
                        isMobile ? setTabsState("sidebar", false) : null
                      }}
                      tooltip="Redeem Code"
                    >
                      <span>
                        <Icons.RedeemCode />
                        <span>Redeem Code</span>
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton
                      onClick={() => {
                        handleCrispToggle();
                         isMobile ? setTabsState("sidebar", false) : null
                      }}
                    >
                       {crispOpen ? <HeadphoneOff /> : <Headset />}
                      <span className="relative flex w-[70px] items-center  overflow-visible text-left">
                        Support
                        {count > 0 && (
                          <div className=" absolute right-0 top-0 flex size-3.5 items-center justify-center rounded-full bg-red-500 p-1  text-[10px] font-medium text-white">
                            {count > 0 ? (count > 99 ? "99+" : count) : ""}
                          </div>
                        )}
                      </span>
                    </SidebarMenuButton>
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
