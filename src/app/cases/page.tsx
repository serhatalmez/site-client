import type { Metadata } from "next";

import CasesClient from "./components/cases-client";

export const metadata: Metadata = {
  title: "Cases | Open Exclusive Skins | CSGOLD",
  description:
    "Browse new CS2 (CS:GO) cases to get Dragon Lore, Howl, or Asiimov skins. Browse gloves, knives, and AWP skins. Win case battles and get unique CS:GO skins on your Steam account",
  keywords:
    "CS cases, case opening, CSGOLD cases, skin cases, open cases, CS case simulator, CS case battles, skin battles, CSGOLD battles, case opening competition, case unboxing 1v1, csgo case 1v1, CS case duels, multiplayer case opening, case unboxing, cs2 case unboxing website",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://csgold.gg/cases",
    siteName: "CSGOLD",
    title: "CS Cases - Open Exclusive Skins | CSGOLD",
    description:
      "Open CS cases on CSGOLD for a chance to win exclusive skins and rare items. Instant case opening with exciting rewards. Start opening cases!",
  },
  twitter: {
    card: "summary_large_image",
    title: "CS Cases - Open Exclusive Skins | CSGOLD",
    description:
      "Discover and open CS cases at CSGOLD for exclusive skins and rare items. Experience instant gratification with every case opened!",
  },
  alternates: {
    canonical: "https://csgold.gg/cases",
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

export default function Cases() {
  return <CasesClient />;
}
