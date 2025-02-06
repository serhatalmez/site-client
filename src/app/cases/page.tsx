import type { Metadata } from "next";

import CasesClient from "./components/cases-client";

export const metadata: Metadata = {
  title: "Cases | Open Exclusive Skins | CSGOLD",
  description:
    "Explore and open a variety of CS cases on CSGOLD. Discover exclusive skins, rare items, and get instant access to your winnings. Join the fun now!",
  keywords:
    "CS cases, case opening, CSGOLD cases, skin cases, open cases, CS case simulator",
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
