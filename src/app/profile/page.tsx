"use client";

import React from "react";

import { Tabs } from "@/components/tabs";
import { Icons } from "@/constants/icons";
import { ProfileContextProvider } from "@/contexts/ProfileContext";

import Bets from "./components/bets";
import Overview from "./components/overview";
import Safety from "./components/safety";
import Transactions from "./components/transactions";
import Verification from "./components/verification";

const ProfileTabs = [
  {
    name: "Overview",
    icon: <Icons.Eye />,
    content: <Overview />,
  },
  {
    name: "Transactions",
    icon: <Icons.Rank />,
    content: <Transactions />,
  },
  {
    name: "Bets",
    icon: <Icons.Users />,
    content: <Bets />,
  },
  {
    name: "User Safety",
    icon: <Icons.Users />,
    content: <Safety />,
  },
  {
    name: "Verification",
    icon: <Icons.Users />,
    content: <Verification />,
  },
];

const ProfilePage = () => {
  return (
    <div className="relative flex size-full items-center justify-center py-4">
      <div className="main-padding size-full h-full text-white">
        <Tabs tabs={ProfileTabs} />
      </div>
    </div>
  );
};

const ProfilePageWrapper = () => {
  return (
    <ProfileContextProvider>
      <ProfilePage />
    </ProfileContextProvider>
  );
};

export default ProfilePageWrapper;
