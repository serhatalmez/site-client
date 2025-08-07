"use client";

import { t } from "@lingui/core/macro";
import { Trans as TransMacro } from "@lingui/react/macro";
import { useMutation } from "@tanstack/react-query";
import { Crisp } from "crisp-sdk-web";
import { ChevronDown, ChevronUp, HeadphoneOff } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import { getLeaderboard, getTicketInfo } from "@/features/leaderboard/domain";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import { EModalType } from "@/features/modal/types";
import type { NavbarItem, OtherGames } from "@/features/navbar/constants";
import { Game_Items } from "@/features/navbar/constants";
import { useModal } from "@/hooks/useModal";
import GiftIcon from "@/icons/gift_filled.svg";
import LeaderboardIcon from "@/icons/leaderboard.svg";
import LinkIcon from "@/icons/link.svg";
import RedeemCode from "@/icons/redeem.svg";
import RewardsIcon from "@/icons/rewards.svg";
import Support from "@/icons/support.svg";
import Vault from "@/icons/vault.svg";
import { cn } from "@/lib/utils";
import { isBrowser } from "@/utils/is-browser";

import AppSidebarUser from "../app-sidebar-user";
import { RewardsDropDown } from "../rewards-dropdown";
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
} from "../ui/sidebar";
import { EventCard } from "./event-card";
import { i18n } from "@lingui/core";

export function AppSidebar() {
  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const [open, setOpen] = useState(true);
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
      if (!data.data) return;
      useLeaderboardStore.setState({
        leaderboardEndDate: data.data.endDate,
      });
    },
  });

  const fetchTicketInfo = useMutation({
    mutationFn: getTicketInfo,
    mutationKey: ["GET_TICKET_INFO"],
    onSuccess: (data) => {
      if (!data.data) return;
      useLeaderboardStore.setState({
        raffleEndDate: data.data.endDate,
      });
    },
  });

  useEffect(() => {
    fetchLeaderboard.mutate();
    fetchTicketInfo.mutate();
  }, []);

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    if (isBrowser()) {
      const savedState = sessionStorage.getItem("navbarOpen");
      if (savedState !== null) {
        setOpen(savedState === "true");
      }

      window.toggleAppNavbarState = toggleSidebar;
    }

    return () => {
      if (isBrowser()) {
        window.toggleAppNavbarState = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMobile, isTablet]);

  useEffect(() => {
    const savedState = sessionStorage.getItem("navbarOpen");
    if (savedState === null) {
      setOpen(!isMobileMode);
      setOpen(true);
    }

    if (isMobileMode) {
      setOpen(false);
      handleActiveView("games");
    }
  }, [isMobileMode]);

  const [rewardsDropdownOpen, setRewardsDropdownOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setRewardsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const Other_Items: OtherGames[] = [
    {
      title: t`Affiliates`,
      url: "/affiliates",
      icon: LinkIcon,
    },
    {
      title: t`Rewards`,
      url: "/rewards",
      icon: RewardsIcon,
      needAuth: true,
    },
    {
      title: t`Leaderboard`,
      url: "/leaderboard",
      icon: LeaderboardIcon,
    },
    {
      title: t`Vault`,
      icon: Vault,
      onClick: () => {
        if (!me) return ssoModal.openModal();
        vaultModal.openModal({ amount: "20" });
        if (isMobileMode) setOpen(false);
      },
      needAuth: true,
    },
    {
      title: t`Redeem Code`,
      icon: RedeemCode,
      onClick: () => {
        if (!me) return ssoModal.openModal();
        redeemAffiliateModal.openModal({ code: "" });
        if (isMobileMode) setOpen(false);
      },
      needAuth: true,
    },
  ];

  return (
    <SidebarProvider>
      <Sidebar
        className="overflow-hidden !border-dark-1 !shadow-sidebarbox"
        collapsible="icon"
        open={open}
        mobileMode={isMobileMode}
        side="left"
        setOpen={setOpen}
      >
        <SidebarHeader
          className={cn(
            "flex h-[60px] flex-row items-center justify-between gap-4 px-6 w-full group-data-[collapsible=icon]:px-2 transition-all duration-200",
          )}
        >
          <div className="flex w-9 items-center gap-2" onClick={toggleSidebar}>
            <div className="flex items-center">
              <SidebarTrigger />
            </div>
          </div>
          <div className="flex w-full items-center justify-center gap-1.5 group-data-[collapsible=icon]:pointer-events-none">
            <div className="relative flex w-full flex-nowrap gap-0.5 overflow-hidden rounded p-0 pb-0.5">
              <Button
                className={cn(
                  `relative overflow-hidden size-auto flex-grow p-2 text-sm font-large rounded-2 !shadow-none`,
                  activeView === "games" ? "" : "bg-dark-1",
                )}
                variant={activeView === "games" ? "default" : "ghost"}
                onClick={() => handleActiveView("games")}
              >
                <TransMacro id="navbar.games">Games</TransMacro>
              </Button>
              <Button
                className={cn(
                  `relative overflow-hidden size-auto flex-grow p-2 text-sm font-large rounded-2 !shadow-none`,
                  activeView === "events" ? "" : "bg-dark-1",
                )}
                variant={activeView === "events" ? "default" : "ghost"}
                onClick={() => handleActiveView("events")}
              >
                <TransMacro id="navbar.events">Events</TransMacro>
              </Button>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup
            className={cn(
              "hide-scrollbar overflow-y-auto overflow-x-hidden",
              me && "mt-2",
            )}
          >
            <div className="w-full">
              <AppSidebarUser />
            </div>

            <div
              ref={dropdownRef}
              className="flex w-full flex-col justify-between gap-6 px-4 py-2 transition-all duration-200 group-data-[collapsible=icon]:px-0"
            >
              <SidebarMenuButton
                asChild
                tooltip={"Rewards"}
                size="lg"
                className="flex h-[50px] w-full justify-between bg-dark-1 text-light-4 transition-all
                       hover:cursor-pointer hover:bg-light-4 hover:text-light-2 group-data-[collapsible=icon]:pl-3 "
                onClick={() => {
                  if (me) {
                    setRewardsDropdownOpen(!rewardsDropdownOpen);
                  } else {
                    window.location.href = "/rewards";
                  }
                }}
              >
                <div className="left-0 flex w-full items-center justify-start gap-3">
                  <GiftIcon className="flex text-green-2 " />

                  <div className="flex items-center justify-between gap-3">
                    <span className="flex text-green-2">
                      {" "}
                      <TransMacro id="navbar.rewards">Rewards</TransMacro>
                    </span>
                  </div>
                  <div className="ml-auto flex items-center justify-end">
                    {me && (
                      <>
                        {rewardsDropdownOpen ? (
                          <ChevronUp className="flex size-5" />
                        ) : (
                          <ChevronDown className="flex size-5" />
                        )}
                      </>
                    )}
                  </div>
                </div>
              </SidebarMenuButton>

              <RewardsDropDown
                className="mt-[52px] group-data-[collapsible=icon]:ml-[50px] group-data-[collapsible=icon]:mt-0"
                dropDownOpen={rewardsDropdownOpen}
                closeDropDown={() => setRewardsDropdownOpen(false)}
              />
            </div>

            {activeView === "games" && (
              <>
                <SidebarMenu className="gap-1  px-4 transition-all duration-200 group-data-[collapsible=icon]:px-0">
                  {Game_Items.map((item) =>
                    item.isGambling &&
                    activeURL === "/play" ? null : item.needAuth && // Skip rendering if the item needAuth is true and user is not authenticated
                      !me ? null : (
                      <SidebarMenuItem
                        key={item.title} // Ensure unique key
                        onClick={() => isMobileMode && setOpen(false)}
                      >
                        <SidebarMenuButton
                          isActive={
                            item.url ? activeURL.startsWith(item.url) : false
                          }
                          asChild
                          tooltip={
                            item.title ||
                            (typeof item.title === "string" ? item.title : "")
                          }
                          size="lg"
                          className="text-light-4 hover:text-light-2"
                        >
                          {item.url && (
                            <Link
                              href={item.url}
                              className="flex items-center gap-3"
                            >
                              {item.icon && <item.icon className="size-5" />}
                              <span>{i18n._(item.title)}</span>
                            </Link>
                          )}
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ),
                  )}
                </SidebarMenu>
              </>
            )}

            {activeView === "events" && (
              <div className="-group-data-[state=expanded]:hidden block">
                <SidebarMenu>
                  <SidebarMenuItem>
                    <div className="flex flex-col items-center justify-center gap-3 px-4">
                      <EventCard
                        title={
                          <TransMacro id="events.weeklyLeaderboard">
                            Weekly Leaderboard
                          </TransMacro>
                        }
                        description={
                          <TransMacro id="events.weeklyLeaderboardDescription">
                            Bet and win to climb the leaderboard
                          </TransMacro>
                        }
                        endDate={leaderboardEndDate}
                        icon="/shared/event-coins.svg"
                        color="#71E42A"
                        route="/leaderboard"
                        buttonVariant="green"
                      />
                      <EventCard
                        title={
                          <TransMacro id="events.weeklyRaffle">
                            Weekly Raffle
                          </TransMacro>
                        }
                        description={
                          <TransMacro id="events.weeklyRaffleDescription">
                            Bet and win tickets to the raffle
                          </TransMacro>
                        }
                        endDate={raffleEndDate}
                        icon="/shared/event-tickets.svg"
                        color="#FF4D4D"
                        route="/leaderboard"
                        buttonVariant="red"
                      />
                    </div>
                  </SidebarMenuItem>
                </SidebarMenu>
              </div>
            )}

            <>
              <SidebarSeparator className="m-4" />
              <SidebarMenu className="gap-1 px-4 transition-all duration-200 group-data-[collapsible=icon]:px-0">
                {Other_Items.map((item) =>
                  item.needAuth && !me ? null : (
                    <SidebarMenuItem
                      key={item.title}
                      onClick={() => isMobileMode && setOpen(false)}
                    >
                      <SidebarMenuButton
                        isActive={item.url === activeURL}
                        asChild
                        tooltip={item.title}
                        tooltip={item.title}
                        size="lg"
                        className="text-light-4 hover:text-light-2"
                        onClick={item.onClick ? item.onClick : undefined}
                      >
                        {item.url ? (
                          <Link
                            href={item.url}
                            className={cn(
                              "flex items-center gap-2",
                              // item.green && "text-green-500/80",
                            )}
                          >
                            {item.icon && <item.icon className="size-5" />}

                            <span>{item.title}</span>
                          </Link>
                        ) : (
                          <span className="flex items-center gap-2">
                            {item.icon && <item.icon className="size-5" />}
                            <span>{item.title}</span>
                          </span>
                        )}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ),
                )}

                <SidebarMenuItem>
                  <SidebarMenuButton
                    asChild
                    size="lg"
                    tooltip={"Support"}
                    onClick={handleCrispToggle}
                    className="text-light-4 hover:text-light-2"
                  >
                    <span>
                      {crispOpen ? <HeadphoneOff /> : <Support />}
                      <span className="relative flex w-[70px] items-center  overflow-visible text-left">
                        <TransMacro id="navbar.support">Support</TransMacro>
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
            </>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}
