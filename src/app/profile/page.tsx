import type { Metadata } from "next";
import React from "react";

import { Tabs } from "@/components/tabs";
import EyeIcon from "@/icons/eye.svg";
import PlaysIcon from "@/icons/plays.svg";
import RankIcon from "@/icons/rank.svg";
import UserSafetyIcon from "@/icons/user-safety.svg";
import VerificationIcon from "@/icons/verification.svg";

import Bets from "./components/bets";
import Overview from "./components/overview";
import Safety from "./components/safety";
import Transactions from "./components/transactions";
import Verification from "./components/verification";

const ProfileTabs = [
  {
    name: "Overview",
    icon: <EyeIcon />,
    content: <Overview />,
  },
  {
    name: "Transactions",
    icon: <RankIcon />,
    content: <Transactions />,
  },
  {
    name: "Plays",
    icon: <PlaysIcon />,
    content: <Bets />,
  },
  {
    name: "User Safety",
    icon: <UserSafetyIcon />,
    content: <Safety />,
  },
  {
    name: "Verification",
    icon: <VerificationIcon />,
    content: <Verification />,
  },
];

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
