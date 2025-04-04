import type { Metadata } from "next";

import AffiliatesClient from "./components/affiliates-client";

export const metadata: Metadata = {
  title: "Affiliates | Earn with CSGOLD",
  description:
    "Join the CSGOLD affiliates program and start earning commissions by promoting our platform. Get access to exclusive tools, high conversion rates, and timely payouts.",
  keywords:
    "CSGOLD affiliates, affiliate marketing, earn commissions, partner with CSGOLD, affiliate program, gaming affiliate",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://csgold.gg/affiliates",
    siteName: "CSGOLD",
    title: "Affiliates Program - Earn with CSGOLD",
    description:
      "Become a part of the CSGOLD affiliates program. Promote our platform, drive traffic, and earn commissions. Start your affiliate journey now!",
  },
  twitter: {
    card: "summary_large_image",
    title: "Affiliates Program - Earn with CSGOLD",
    description:
      "Join the CSGOLD affiliates program to earn commissions by promoting our gaming platform. Discover how you can benefit!",
  },
  alternates: {
    canonical: "https://csgold.gg/affiliates",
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

export default async function AffiliatesPage() {
  return <AffiliatesClient />;
}
