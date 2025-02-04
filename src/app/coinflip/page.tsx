import type { Metadata } from "next";

import CoinflipClient from "./components/coinflip-client";
import { CoinflipCreate } from "@/components/modals/coinflip-create";
import { ProvablyFairModal } from "@/components/modals/provably-fair-modal";

export const metadata: Metadata = {
  title: "Coinflip | Challange Players & Win Big | CSGOLD",
  description:
    "Dive into the excitement of CSGOLD's Coinflip. Bet coins to challenge players, flip for fortune, and win skins or cryptocurrency. Instant withdrawals, fair flips, various betting options.",
  keywords:
    "CSGO coinflip, skin gambling, CSGOLD coinflip, crypto betting, skin withdrawal, coin toss game, CS skin betting",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://csgold.gg/coinflip",
    siteName: "CSGOLD",
    title: "Coinflip - Bet Coins, Win Skins & Crypto | CSGOLD",
    description:
      "Experience the thrill of coinflip at CSGOLD. Bet with coins, challenge others, and win skins or crypto. Fair, fast, and fun - join the flipping frenzy now!",
  },
  twitter: {
    card: "summary_large_image",
    title: "Coinflip - Bet Coins, Win Skins & Crypto | CSGOLD",
    description:
      "Bet coins on CSGOLD's coinflip to challenge players and win skins or cryptocurrency. Enjoy instant, fair, and engaging gameplay!",
  },
  alternates: {
    canonical: "https://csgold.gg/coinflip",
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

export default function Coinflip() {
  return (
    <>
      <CoinflipCreate />
      <CoinflipClient />
      <ProvablyFairModal />
    </>
  );
}
