"use client";

import { useMutation } from "@tanstack/react-query";
import { Crisp } from "crisp-sdk-web";
import { HeadphoneOff } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { Event } from "@/components/modals/event";
import { Icons } from "@/constants/icons";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import { getLeaderboard, getTicketInfo } from "@/features/leaderboard/domain";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { isBrowser } from "@/utils/is-browser";

import AppSidebarUser from "../app-sidebar-user";
import { EventCard } from "../event-card";
import { EventCardSimplified } from "../event-card-simplified";
import { BigWin } from "../modals/big-win";
import { BlockModal } from "../modals/BlockModal";
import { CaseInspector } from "../modals/case-inspector";
import { EnableTwoFactor } from "../modals/enable-two-factor";
import InfoCardModal from "../modals/info-card-modal";
import { KYC } from "../modals/kyc";
import { MuteModal } from "../modals/mute-user";
import { OtherProfile } from "../modals/other-profile";
import { RedeemAffiliate } from "../modals/redeem-affiliate";
import { SelfBan } from "../modals/self-ban";
import { SSOModal } from "../modals/sso-modal";
import { TipModal } from "../modals/TipModal";
import { VerifyTwoFactor } from "../modals/verify-two-factor";
import { XPBreakdown } from "../modals/xp-breakdown";
import { Button } from "../ui/button";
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
} from "./navbar-wrapper";

const items = [
  {
    title: "Spin",
    url: "/spin",
    icon: Icons.Roulette,
    isGambling: true,
  },
  {
    title: "Plinko",
    url: "/plinko",
    icon: Icons.Plinko,
    isGambling: true,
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
    // green: true,
  },
  {
    title: "Leaderboard",
    url: "/leaderboard",
    icon: Icons.Leaderboard,
  },
];

export function AppSidebar() {
  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const [open, setOpen] = useState(false);
  const [isMobileMode, setIsMobileMode] = useState(false);

  const redeemAffiliateModal = useModal(EModalType.REDEEM_AFFILIATE);
  const vaultModal = useModal(EModalType.VAULT);
  const ssoModal = useModal(EModalType.SSO_MODAL);

  const pathname = usePathname();
  const handleActiveView = (view: string) => {
    setActiveView(view);
  };

  const [activeView, setActiveView] = useState("games");
  useEffect(() => {
    setActiveURL(pathname);

    return () => {
      Crisp.message.offMessageReceived();
    };
  }, [pathname]);

  const [activeURL, setActiveURL] = useState("");

  const { leaderboardEndDate, raffleEndDate } = useLeaderboardStore();

  const fetchLeaderboard = useMutation({
    mutationFn: getLeaderboard,
    mutationKey: ["GET_LEADERBOARD"],
    onSuccess: (data) => {
      useLeaderboardStore.setState({
        leaderboardEndDate: data.data.endDate,
      });
    },
  });

  const fetchTicketInfo = useMutation({
    mutationFn: getTicketInfo,
    mutationKey: ["GET_TICKET_INFO"],
    onSuccess: (data) => {
      useLeaderboardStore.setState({
        raffleEndDate: data.data.endDate,
      });
    },
  });

  useEffect(() => {
    fetchLeaderboard.mutate();
    if (me) {
      fetchTicketInfo.mutate();
    }
  }, [me]);

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isBrowser()) return;

    Crisp.message.onMessageReceived(() => {
      setCount(Crisp.chat.unreadCount());
    });

    Crisp.session.onLoaded(() => {
      setTimeout(() => {
        setCount(Crisp.chat.unreadCount());
      }, 100);
    });

    Crisp.chat.onChatClosed(() => {
      setCrispOpen(false);
    });
  }, [isMobileMode]);

  const [crispOpen, setCrispOpen] = useState(false);

  const handleCrispToggle = useCallback(() => {
    if (!isBrowser()) return;

    if (isMobileMode) {
      setOpen(false);
    }
    if (crispOpen) {
      Crisp.chat.hide();
      setCrispOpen(false);
    } else {
      Crisp.chat.show();
      Crisp.chat.open();
      setCrispOpen(true);
      setCount(0);
    }
  }, [crispOpen]);

  function toggleSidebar() {
    handleActiveView("games");

    setOpen((prev) => {
      const newState = !prev;
      sessionStorage.setItem("navbarOpen", String(newState));
      return newState;
    });
  }

  useEffect(() => {
    if (sessionStorage.getItem("navbarOpen") === null) {
      sessionStorage.setItem("navbarOpen", "false");
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedState = sessionStorage.getItem("navbarOpen");
      if (savedState !== null) {
        setOpen(savedState === "true");
      }

      window.toggleAppNavbarState = toggleSidebar;
    }

    return () => {
      if (typeof window !== "undefined") {
        window.toggleAppNavbarState = null;
      }
    };
  }, []);

  const { isMobile, isTablet } = useDeviceSize();

  useEffect(() => {
    function handleResize() {
      const width = window.innerWidth;

      if (width < 1280) {
        setIsMobileMode(true);
      } else {
        setIsMobileMode(false);
      }
    }

    handleResize();

    // window.addEventListener("resize", handleResize);
    // return () => window.removeEventListener("resize", handleResize);
  }, [isMobile, isTablet]);

  useEffect(() => {
    const savedState = sessionStorage.getItem("navbarOpen");
    if (savedState === null) {
      setOpen(!isMobileMode);
    }
  }, [isMobileMode]);
  useEffect(() => {
    if (isMobileMode) {
      setOpen(false);
    }
  }, [isMobileMode]);

  return (
    <SidebarProvider>
      <Event />
      <RedeemAffiliate />
      <XPBreakdown />
      <SelfBan />
      <KYC />
      <BigWin />
      <OtherProfile />
      <MuteModal />
      <TipModal />
      <BlockModal />
      <CaseInspector />
      <EnableTwoFactor />
      <VerifyTwoFactor />
      <InfoCardModal />
      <SSOModal />
      <Sidebar
        className="overflow-hidden !border-gray-secondary !shadow-sidebarbox"
        collapsible="icon"
        open={open}
        mobileMode={isMobileMode}
        side="left"
        setOpen={setOpen}
      >
        <SidebarHeader
          className={twMerge(
            "flex h-[60px] flex-row items-center justify-between gap-2.5 border-b border-gray-secondary px-3",
          )}
        >
          <div className="flex w-9 items-center gap-2" onClick={toggleSidebar}>
            <div className="flex w-9 items-center">
              <SidebarTrigger className="fixed ml-[-3px] xl:hidden" />
            </div>
          </div>
          <div className="flex w-full justify-between gap-1.5 group-data-[collapsible=icon]:pointer-events-none">
            <Button
              className={"w-full truncate"}
              variant={activeView === "games" ? "default" : "secondary"}
              size="sm"
              onClick={() => handleActiveView("games")}
            >
              Games
            </Button>
            <Button
              className={"w-full truncate"}
              variant={activeView === "events" ? "default" : "secondary"}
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
                {me && (
                  <>
                    <SidebarMenu>
                      <AppSidebarUser />
                    </SidebarMenu>
                    <SidebarSeparator className="my-2" />
                  </>
                )}

                <SidebarMenu>
                  {items.map((item) =>
                    item.isGambling && activeURL === "/play" ? null : (
                      <SidebarMenuItem
                        key={item.title} // Ensure unique key
                        onClick={() => isMobileMode && setOpen(false)}
                      >
                        <SidebarMenuButton
                          isActive={
                            activeURL.startsWith(item.url) ||
                            (item.url === "/roulette" && activeURL === "/")
                          }
                          asChild
                          size="lg"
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
                    ),
                  )}
                </SidebarMenu>
                <SidebarSeparator className="my-2" />

                <SidebarMenu>
                  {divided_items.map((item) => (
                    <SidebarMenuItem
                      key={item.title}
                      onClick={() => isMobileMode && setOpen(false)}
                    >
                      <SidebarMenuButton
                        isActive={item.url === activeURL}
                        asChild
                        size="lg"
                      >
                        <Link
                          href={item.url}
                          className={twMerge(
                            "flex items-center gap-2",
                            // item.green && "text-green-500/80",
                          )}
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
                <SidebarMenu>
                  <SidebarMenuItem>
                    <div className="flex flex-col gap-3">
                      <EventCard
                        title="Weekly Leaderboard"
                        description="Bet and win to climb the leaderboard"
                        endDate={leaderboardEndDate}
                        items={{
                          Prize:
                            "Win a share of 5,000 gold in the weekly leaderboard.",
                        }} // not being used
                        link="/leaderboard" //not being used
                        icon="https://cdn.csgold.bet/assets/v2/event/leaderboard-event.png"
                        color="#58F67B"
                        route="/leaderboard"
                      />
                      <EventCard
                        title="Weekly Raffle"
                        description="Bet and win tickets to the raffle"
                        endDate={raffleEndDate}
                        items={{
                          Prize:
                            "Win a share of 500 gold in the weekly raffle.",
                        }} // not being used
                        link="/leaderboard" //not being used
                        icon="https://cdn.csgold.bet/assets/v2/event/raffle-event.png"
                        color="#FF2D30"
                        route="/leaderboard"
                      />
                    </div>
                  </SidebarMenuItem>
                </SidebarMenu>
              </div>
            )}
            {activeView === "games" && (
              <>
                <SidebarSeparator className="my-2" />
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      size="lg"
                      onClick={() => {
                        if (!me) return ssoModal.openModal();
                        vaultModal.openModal({ amount: "20" });
                        if (isMobileMode) setOpen(false);
                      }}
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
                        if (!me) return ssoModal.openModal();
                        redeemAffiliateModal.openModal({ code: "" });
                        if (isMobileMode) setOpen(false);
                      }}
                    >
                      <span>
                        <Icons.RedeemCode />
                        <span>Redeem Code</span>
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      size="lg"
                      onClick={handleCrispToggle}
                    >
                      <span>
                        {crispOpen ? <HeadphoneOff /> : <Icons.Support />}
                        <span className="relative flex w-[70px] items-center  overflow-visible text-left">
                          Support
                          {count > 0 && (
                            <div className=" absolute right-0 top-0 flex size-3.5 items-center justify-center rounded-full bg-red-500 p-1 text-[10px] font-medium text-white">
                              {count > 0 ? (count > 99 ? "99+" : count) : ""}
                            </div>
                          )}
                        </span>
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>

                <SidebarMenu>
                  <SidebarMenuItem>
                    <div className="mt-3 flex flex-col gap-3 px-2">
                      <EventCardSimplified
                        title="Weekly Leaderboard"
                        description="Bet and win to climb the leaderboard" // not being used
                        endDate={leaderboardEndDate}
                        items={{
                          Prize:
                            "Win a share of 5,000 gold in the weekly leaderboard.",
                        }} // not being used
                        link="/leaderboard" //not being used
                        icon="https://cdn.csgold.bet/assets/v2/event/leaderboard-event.png"
                        color="#58F67B"
                        route="/leaderboard"
                      />
                      <EventCardSimplified
                        title="Weekly Raffle"
                        description="Bet and win tickets to the raffle" // not being used
                        endDate={raffleEndDate}
                        items={{
                          Prize:
                            "Win a share of 500 gold in the weekly raffle.",
                        }} // not being used
                        link="/leaderboard" //not being used
                        icon="https://cdn.csgold.bet/assets/v2/event/raffle-event.png"
                        color="#FF2D30"
                        route="/leaderboard"
                      />
                    </div>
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
