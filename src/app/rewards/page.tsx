import type { Metadata } from "next";

import RewardClient from "./components/rewards-client";

export const metadata: Metadata = {
  title: "Rewards | Daily & Level Cases | CSGOLD",
  description:
    "Unlock daily and level-based cases on CSGOLD. Increase your rewards by wagering more, earn cases based on your level, and enjoy daily surprises.",
  keywords:
    "CSGOLD rewards, daily cases, level cases, CSGO rewards system, wagering rewards, case opening rewards",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://csgold.gg/rewards",
    siteName: "CSGOLD",
    title: "Rewards - Daily & Level Cases | CSGOLD",
    description:
      "Discover your rewards at CSGOLD with daily cases and additional cases as you level up. The more you wager, the better your daily rewards. Start unlocking now!",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rewards - Daily & Level Cases | CSGOLD",
    description:
      "Claim your daily cases and level up for more rewards at CSGOLD. Your wagering increases your daily case quality. Get rewarded for playing!",
  },
  alternates: {
    canonical: "https://csgold.gg/rewards",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function Rewards() {
  return <RewardClient />;
}
