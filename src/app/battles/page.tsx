import type { Metadata } from "next";

import { getActiveBattles } from "@/features/battles/domain";

import { BattlesClient } from "./components/battles-client";

export const metadata: Metadata = {
  title: "Case Battles | Challenge Players & Win Big | CSGOLD",
  description:
    "Join thrilling CS case battles on CSGOLD. Challenge other players in real-time, open cases head-to-head, and win valuable skins. Instant payouts, fair competition, multiple battle modes available.",
  keywords:
    "CS case battles, skin battles, CSGOLD battles, case opening competition, CS case duels, multiplayer case opening",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://csgold.gg/battles",
    siteName: "CSGOLD",
    title: "CS Case Battles - Challenge Players & Win Big | CSGOLD",
    description:
      "Challenge players to exciting case battles on CSGOLD. Compete in real-time, open cases head-to-head, and win valuable skins. Join the action now!",
  },
  twitter: {
    card: "summary_large_image",
    title: "CS Case Battles - Challenge Players & Win Big | CSGOLD",
    description:
      "Challenge players to exciting case battles on CSGOLD. Compete in real-time, open cases head-to-head, and win valuable skins. Join the action now!",
  },
  alternates: {
    canonical: "https://csgold.gg/battles",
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

export default async function BattlesPage() {
  const initialBattles = await getActiveBattles();

  return (
    <div className="main-padding relative w-full">
      <div className="mx-auto w-full">
        <BattlesClient initialData={initialBattles} />
      </div>
    </div>
  );
}
