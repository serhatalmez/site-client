"use client";

import { Crisp } from "crisp-sdk-web";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import ChatIcon from "@/icons/chat.svg";
import NavbarBrowseIcon from "@/icons/navbar_browse.svg";
import NavbarGamesIcon from "@/icons/navbar_games.svg";
import NavbarGiftIcon from "@/icons/navbar_gift.svg";
import NavbarNotificationIcon from "@/icons/navbar_notification.svg";
import SupportIcon from "@/icons/support.svg";

import type { TabsItem } from "./mobile-navbar-item";
import { MobileNavbarItem } from "./mobile-navbar-item";
import { NavbarNotificationCenter } from "./navbar-notification-center";

const Tabs: Array<TabsItem> = [
  {
    name: "Browse",
    icon: NavbarBrowseIcon,
    type: "action",
    action: () => {
      useAppStore.setState((state) => ({
        sidebarStates: {
          ...state.sidebarStates,
          main: !state.sidebarStates.main,
        },
      }));
    },
  },
  {
    name: "Games",
    icon: NavbarGamesIcon,
    type: "action",
    action: () => {
      useAppStore.setState((state) => ({
        sidebarStates: {
          ...state.sidebarStates,
          main: !state.sidebarStates.main,
        },
      }));
    },
  },
  {
    name: "Rewards",
    icon: NavbarGiftIcon,
    type: "href",
    href: "/rewards",
  },
  {
    name: "Notifications",
    icon: NavbarNotificationIcon,
    type: "popup",
    page: <NavbarNotificationCenter />,
  },
  {
    name: "Chat",
    icon: ChatIcon,
    type: "action",
    action: () => {
      useAppStore.setState((state) => ({
        sidebarStates: {
          ...state.sidebarStates,
          chat: !state.sidebarStates.chat,
        },
      }));
    },
  },
  {
    name: "Support",
    icon: SupportIcon,
    type: "action",
    action: () => {
      const isCrispOpen = useAppStore.getState().supportOpen;

      useAppStore.setState((state) => ({
        ...state,
        supportOpen: !isCrispOpen,
      }));

      if (isCrispOpen) {
        Crisp.chat.hide();
      } else {
        Crisp.chat.show();
        Crisp.chat.open();
      }
    },
  },
];

const AppMobileNavbar = () => {
  const router = useRouter();
  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );
  const pathname = usePathname();
  const navbarRef = useRef<HTMLDivElement | null>(null);

  const [currentTab, setCurrentTab] = useState<string>("");

  useEffect(() => {
    setCurrentTab("");
  }, [pathname]);

  const handleClick = (item: TabsItem) => {
    if (item.type === "href" && item.href) {
      router.push(item.href);
    } else if (item.type === "popup") {
      setCurrentTab((prev) => (prev === item.name ? "" : item.name));
    } else if (item.type === "action") {
      item.action?.();
    }
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navbarRef.current && !navbarRef.current.contains(e.target as Node)) {
        setCurrentTab("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div
      id="mobile-navbar"
      ref={navbarRef}
      className="fixed -bottom-px z-50 flex w-full flex-col items-center"
    >
      <div className="relative left-0 z-40 flex w-full items-center justify-center gap-2 rounded-t-lg border-t border-dark-1 bg-dark-2 lg:hidden">
        {Tabs.map((item, index) => {
          if (item.type === "popup") {
            if (currentTab === item.name) {
              return (
                <div key={index} className="w-full">
                  {item.page}
                </div>
              );
            }
          }
          return null;
        })}
      </div>

      <div className="relative z-50 flex h-16 w-full items-center justify-center gap-2 bg-dark-3 lg:hidden">
        {Tabs.map((item, index) => {
          return (
            <MobileNavbarItem
              key={index}
              item={item}
              isActive={currentTab === item.name}
              onClick={() => handleClick(item)}
              avatar={me ? me.avatar : undefined}
            />
          );
        })}
      </div>
    </div>
  );
};

export { AppMobileNavbar };
