import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | CSGOLD - Fair Unboxing Platform",
  description:
    "Read CSGOLD's Terms of Service. Learn about our platform rules, user responsibilities, account policies, and fair gameplay guarantees. Operated by Opuline LTD, providing transparent and secure unboxing experiences.",
  keywords:
    "CSGOLD terms of service, unboxing rules, rules, user agreement, fair unboxing, CS:2 unboxing platform, CSGOLD policies, CS:GO betting, betting, unboxing, esports, CSGOLD, skin betting, case opening, case battles, provably fair, instant withdrawals, skin unboxing, CS2 skins, CS:GO skins trading, secure unboxing platform",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://csgold.gg/tos",
    siteName: "CSGOLD",
    title: "Terms of Service | CSGOLD - Premium unboxing Platform",
    description:
      "Official Terms of Service for CSGOLD - Your trusted platform for fair and secure unboxing experiences. Read about our comprehensive user protection policies, fair gameplay rules, and secure unboxing environment.",
  },
  twitter: {
    card: "summary",
    title: "Terms of Service | CSGOLD - Premium unboxing Platform",
    description:
      "Official Terms of Service for CSGOLD. Fair unboxing rules, user protection policies, and secure unboxing environment. Read our comprehensive terms.",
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

export default function SpinLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
