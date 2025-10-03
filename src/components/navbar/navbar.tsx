"use client";

import { i18n } from "@lingui/core";
import { t } from "@lingui/core/macro";
import { Trans as TransMacro } from "@lingui/react/macro";
import { useMutation } from "@tanstack/react-query";
import { Crisp } from "crisp-sdk-web";
import { ChevronDown, ChevronUp, HeadphoneOff } from "lucide-react";
import SidebarIcon from "@/icons/sidebar.svg";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useShallow } from "zustand/react/shallow";

import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import { getLeaderboard, getTicketInfo } from "@/features/leaderboard/domain";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import { EModalType } from "@/features/modal/types";
import type { OtherGames } from "@/features/navbar/constants";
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
  SidebarSeparator,
} from "../ui/sidebar";
import { EventCard } from "./event-card";

export function AppSidebar() {
  const { me, sidebarStates } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      sidebarStates: state.sidebarStates,
    })),
  );

  const redeemAffiliateModal = useModal(EModalType.REDEEM_AFFILIATE);
  const vaultModal = useModal(EModalType.VAULT);
  const ssoModal = useModal(EModalType.SSO_MODAL);

  const { isMobile } = useDeviceSize();

  const pathname = usePathname();

  const open = useMemo(() => sidebarStates.main, [sidebarStates.main]);

  useEffect(() => {
    setActiveURL(pathname);

    return () => {
      Crisp.message.offMessageReceived();
    };
  }, [pathname]);

  const [activeURL, setActiveURL] = useState("");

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
  }, [isMobile]);

  const [crispOpen, setCrispOpen] = useState(false);

  const handleCrispToggle = useCallback(() => {
    if (!isBrowser()) return;

    if (isMobile) {
      toggleSidebar(false);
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

  function toggleSidebar(bool?: boolean) {
    useAppStore.setState((state) => ({
      sidebarStates: {
        ...state.sidebarStates,
        main: bool !== undefined ? bool : !state.sidebarStates.main,
      },
    }));
  }

  useEffect(() => {
    toggleSidebar(!isMobile);
  }, [isMobile]);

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
        if (isMobile) toggleSidebar(false);
      },
      needAuth: true,
    },
    {
      title: t`Redeem Code`,
      icon: RedeemCode,
      onClick: () => {
        if (!me) return ssoModal.openModal();
        redeemAffiliateModal.openModal({ code: "" });
        if (isMobile) toggleSidebar(false);
      },
      needAuth: true,
    },
  ];

  return (
    <Sidebar
      className="overflow-hidden !shadow-sidebarbox"
      collapsible="icon"
      open={open}
      side="left"
      sidebarId="main"
    >
      <div
        className={cn(
          "flex h-[60px] flex-row items-center justify-between gap-3 px-6 w-full group-data-[collapsible=icon]:px-2 transition-all duration-200",
        )}
      >
        <div>
          <Button
            variant="link"
            size="icon"
            className="flex !size-10"
            onClick={() => toggleSidebar()}
          >
            <SidebarIcon className="!size-5" />
          </Button>
        </div>

        <div className="flex w-full flex-nowrap gap-1.5 overflow-hidden group-data-[collapsible=icon]:pointer-events-none">
          <Button variant={"flat"} className="h-9 w-full">
            <TransMacro id="navbar.games">Games</TransMacro>
          </Button>
          <Button variant={"link"} className="h-9 w-full !px-3">
            <TransMacro id="navbar.sports">Sports</TransMacro>
          </Button>
        </div>
      </div>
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
              tooltip={i18n._({ id: "navbar.rewards", message: "Rewards" })}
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

          <SidebarMenu className="gap-1  px-4 transition-all duration-200 group-data-[collapsible=icon]:px-0">
            {Game_Items.map((item, idx) =>
              item.isGambling && activeURL === "/play" ? null : item.needAuth &&
                !me ? null : (
                <SidebarMenuItem
                  key={item.url ?? idx}
                  onClick={() => isMobile && toggleSidebar(false)}
                >
                  <SidebarMenuButton
                    isActive={item.url ? activeURL.startsWith(item.url) : false}
                    asChild
                    tooltip={i18n._(item.title)}
                    size="lg"
                    className="text-light-4 hover:text-light-2"
                  >
                    {item.url && (
                      <Link href={item.url} className="flex items-center gap-3">
                        {item.icon && <item.icon className="size-5" />}
                        <span>{i18n._(item.title)}</span>
                      </Link>
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ),
            )}
          </SidebarMenu>

          <>
            <SidebarSeparator className="m-4" />
            <SidebarMenu className="gap-1 px-4 transition-all duration-200 group-data-[collapsible=icon]:px-0">
              {Other_Items.map((item, index) =>
                item.needAuth && !me ? null : (
                  <SidebarMenuItem
                    key={index}
                    onClick={() => isMobile && toggleSidebar(false)}
                  >
                    <SidebarMenuButton
                      isActive={item.url === activeURL}
                      asChild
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
                  tooltip={i18n._({
                    id: "navbar.support",
                    message: "Support",
                  })}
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
  );
}
