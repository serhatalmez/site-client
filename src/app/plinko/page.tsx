import type { Metadata } from "next";

import PlinkoClient from "./components/plinko-client";

export const metadata: Metadata = {
  title: "Plinko | Drop, Bet, and Win | CSGOLD",
  description:
    "Experience the fun of Plinko at CSGOLD. Drop your coins, watch them bounce, and bet for the chance to win skins or crypto. Simple gameplay, big rewards.",
  keywords:
    "CSGO Plinko, Plinko game, CSGOLD Plinko, coin drop game, skin gambling, crypto gambling, Plinko betting",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://csgold.gg/plinko",
    siteName: "CSGOLD",
    title: "Plinko - Drop, Bet, and Win | CSGOLD",
    description:
      "Try your luck with Plinko at CSGOLD. Bet coins, watch them fall, and win skins or cryptocurrency. It's all about where the coins land!",
  },
  twitter: {
    card: "summary_large_image",
    title: "Plinko - Drop, Bet, and Win | CSGOLD",
    description:
      "Drop into Plinko at CSGOLD for a chance to win big. Bet your coins, see them tumble, and collect your rewards. Join the excitement now!",
  },
  alternates: {
    canonical: "https://csgold.gg/plinko",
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

export default function Plinko() {
  return <PlinkoClient />;
}
