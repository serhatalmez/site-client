import type { Metadata } from "next";
import React from "react";

import { Tabs } from "@/components/tabs";
import { Icons } from "@/constants/icons";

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
    name: "Plays",
    icon: <Icons.Plays />,
    content: <Bets />,
  },
  {
    name: "User Safety",
    icon: <Icons.UserSafety />,
    content: <Safety />,
  },
  {
    name: "Verification",
    icon: <Icons.Verification />,
    content: <Verification />,
  },
];

export const metadata: Metadata = {
  title: "My Gaming Profile | CSGOLD Dashboard",
  description:
    "Access your CSGOLD gaming profile. View your stats, manage your inventory, track your battle history, and customize your experience. Secure profile management for CSGOLD players.",
  keywords:
    "CSGOLD profile, gaming stats, player dashboard, battle history, inventory management",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://csgold.gg/profile/bets",
    siteName: "CSGOLD",
    title: "My Gaming Profile | CSGOLD Dashboard",
    description:
      "Access your personal CSGOLD dashboard. View stats, manage inventory, and track your gaming journey. Your complete gaming profile in one secure place.",
  },
  twitter: {
    card: "summary",
    title: "My Gaming Profile | CSGOLD Dashboard",
    description:
      "Access your personal CSGOLD dashboard. View stats, manage inventory, and track your gaming journey.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: "https://csgold.gg/profile",
  },
};
const ProfilePage = () => {
  return (
    <div className="relative flex size-full items-center justify-center">
      <div className="main-padding size-full h-full text-white">
        <Tabs tabs={ProfileTabs} />
      </div>
    </div>
  );
};

export default ProfilePage;
