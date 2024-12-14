import type { Metadata } from "next";

import TOSClient from "./tos";

export const metadata: Metadata = {
  title: "Terms of Service | CSGOLD - Fair Gaming Platform",
  description:
    "Read CSGOLD's Terms of Service. Learn about our gaming rules, user responsibilities, account policies, and fair gameplay guarantees. Operated by Opuline LTD, providing transparent and secure gaming experiences.",
  keywords:
    "CSGOLD terms of service, gaming rules, user agreement, fair gaming, CS:2 gaming platform, CSGOLD policies, CS:GO betting, CS:GO casino, casino, betting, gambling, gaming, esports, CSGOLD, skin betting, case opening, case battles, provably fair, instant withdrawals, skin gambling, CS2 skins, CS:GO skins trading, secure gaming platform",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://csgold.gg/tos",
    siteName: "CSGOLD",
    title: "Terms of Service | CSGOLD - Premium Gaming Platform",
    description:
      "Official Terms of Service for CSGOLD - Your trusted platform for fair and secure gaming experiences. Read about our comprehensive user protection policies, fair gameplay rules, and secure gaming environment.",
  },
  twitter: {
    card: "summary",
    title: "Terms of Service | CSGOLD - Premium Gaming Platform",
    description:
      "Official Terms of Service for CSGOLD. Fair gaming rules, user protection policies, and secure gaming environment. Read our comprehensive terms.",
    creator: "@CSGOLD",
  },
  alternates: {
    canonical: "https://csgold.gg/tos",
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

export default function TOS() {
  return <TOSClient />;
}
