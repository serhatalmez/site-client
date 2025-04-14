import type { Metadata } from "next";

import { getActiveBattles } from "@/features/battles/domain";

import { BattlesClient } from "./components/battles-client";

export const metadata: Metadata = {
  title: "Case Battles | Challenge Players & Win Big | CSGOLD",
  description:
    "Browse new CS2 and CSGO cases to get Dragon Lore, Howl, or Asiimov skins. Browse gloves, knives, and AWP skins. Win case battles and get unique CS:GO skins on your Steam account.",
  keywords:
    "CS case battles, skin battles, CSGOLD battles, case opening competition, case unboxing 1v1, csgo case 1v1, CS case duels, multiplayer case opening, case unboxing, cs2 case unboxing website",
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
