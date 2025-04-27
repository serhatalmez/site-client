"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import NavbarBrowseIcon from "@/icons/navbar_browse.svg";
import NavbarGamesIcon from "@/icons/navbar_games.svg";
import NavbarGiftIcon from "@/icons/navbar_gift.svg";
import NavbarNotificationIcon from "@/icons/navbar_notification.svg";
import UserIcon from "@/icons/user.svg";

import type { TabsItem } from "./mobile-navbar-item";
import { MobileNavbarItem } from "./mobile-navbar-item";
import { NavbarBrowse } from "./navbar-browse";
import { NavbarGames } from "./navbar-games";
import { NavbarNotificationCenter } from "./navbar-notification-center";
const Tabs: Array<TabsItem> = [
  {
    name: "Browse",
    icon: NavbarBrowseIcon,
    type: "popup",
    page: <NavbarBrowse />,
  },
  {
    name: "Games",
    icon: NavbarGamesIcon,
    type: "popup",
    page: <NavbarGames />,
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
    name: "Profile",
    icon: UserIcon,
    type: "href",
    href: "/profile",
  },
];

const AppMobileNavbar = () => {
  const router = useRouter();
  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const [currentTab, setCurrentTab] = useState<string>("");
  const handleClick = (item: TabsItem) => {
    if (item.type === "href" && item.href) {
      router.push(item.href);
      setCurrentTab("");
    } else if (item.type === "popup") {
      // "Popup clicked" logic here
      if (currentTab === item.name) {
        setCurrentTab("");
      } else {
        setCurrentTab(item.name);
      }
    }
  };

  return (
    <>
      <div className="fixed bottom-0 z-50 flex h-16 w-full items-center justify-center gap-2 bg-dark-1 lg:hidden">
        {Tabs.map((item, index) => {
          return (
            <MobileNavbarItem
              key={index}
              item={item}
              isActive={currentTab === item.name} // Determine if the item is active
              onClick={() => handleClick(item)}
              avatar={me ? me.avatar : undefined} // Set avatar if 'me' exists
            />
          );
        })}
      </div>
      <div className="fixed bottom-16 left-0 z-40 flex w-full items-center justify-center gap-2 rounded-t-lg border-t-2 border-dark-1 bg-dark-2 lg:hidden">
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
          return null; // Return null for non-popup items
        })}
      </div>
    </>
  );
};

export { AppMobileNavbar };
