"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";

import type { TabsItem } from "./mobile-navbar-item";
import { MobileNavbarItem } from "./mobile-navbar-item";
import { NavbarNotificationCenter } from "./navbar-notification-center";

const Tabs: Array<TabsItem> = [
  {
    name: "Browse",
    icon: Icons.NavbarBrowse,
    type: "popup",
    page: (
      <>
        <div className="text-gold-main">Test</div>
      </>
    ),
  },
  {
    name: "Games",
    icon: Icons.NavbarGames,
    type: "popup",
    page: (
      <>
        <div className="text-gold-main">Test</div>
      </>
    ),
  },
  {
    name: "Rewards",
    icon: Icons.NavbarGift,
    type: "href",
    href: "/rewards",
  },
  {
    name: "Notifications",
    icon: Icons.NavbarNotification,
    type: "popup",
    page: <NavbarNotificationCenter />,
  },
  {
    name: "Profile",
    icon: Icons.User,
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
      <div className="fixed bottom-16 left-0 z-40 flex w-full items-center justify-center gap-2 bg-dark-2 lg:hidden">
        {Tabs.map((item, index) => {
          if (item.type === "popup") {
            if (currentTab === item.name) {
              return <div key={index}>{item.page}</div>;
            }
          }
          return null; // Return null for non-popup items
        })}
      </div>
    </>
  );
};

export { AppMobileNavbar };
