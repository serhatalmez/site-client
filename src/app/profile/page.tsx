import type { Metadata } from "next";
import React from "react";

import { Tabs } from "@/components/tabs";

import Bets from "./components/bets";
import Overview from "./components/overview";
import Safety from "./components/safety";
import Transactions from "./components/transactions";
import Verification from "./components/verification";

export const metadata: Metadata = {
  title: "My Profile | CSGOLD Dashboard",
  description:
    "Access your CSGOLD profile. View your stats, manage your inventory, track your battle history, and customize your experience. Secure profile management for CSGOLD players.",
  keywords:
    "CSGOLD profile, player stats, player dashboard, battle history, inventory management",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://csgold.gg/profile/bets",
    siteName: "CSGOLD",
    title: "My Profile | CSGOLD Dashboard",
    description:
      "Access your personal CSGOLD dashboard. View stats, manage inventory, and track your journey. Your complete profile in one secure place.",
  },
  twitter: {
    card: "summary",
    title: "My Profile | CSGOLD Dashboard",
    description:
      "Access your personal CSGOLD dashboard. View stats, manage inventory, and track your journey.",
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

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: { tip?: string };
}) {
  const ProfileTabs = [
    { name: "Overview" },
    { name: "Transactions" },
    { name: "Plays" },
    { name: "User Safety" },
    { name: "Verification" },
  ];

  const tabContents = [
    <Overview key="overview" />,
    <Transactions key="transactions" />,
    <Bets key="bets" />,
    <Safety key="safety" />,
    <Verification key="verification" />,
  ];

  const tip = await searchParams.tip;

  return (
    <div className="relative flex size-full items-center justify-center">
      <div className="main-padding size-full h-full text-white">
        <Tabs
          tabs={ProfileTabs}
          showContent={false}
          tabsClassName="w-full"
          buttonClassName="text-sm"
          defaultIndex={0}
        />
        <div className="mt-4">{tabContents[0]}</div>
      </div>
    </div>
  );
}
