import type { Metadata } from "next";

import ProvablyFairClient from "./components/provably-fair-client";

export const metadata: Metadata = {
  title: "Provably Fair | Transparent Gaming | CSGOLD",
  description:
    "Understand how CSGOLD ensures fair play with our Provably Fair system. Check game results, verify outcomes, and trust in the transparency of your gaming experience.",
  keywords:
    "provably fair CSGOLD, CSGO fair play, transparent gaming, game verification, CSGOLD fairness, gambling integrity",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://csgold.gg/provably-fair",
    siteName: "CSGOLD",
    title: "Provably Fair - Transparent Gaming | CSGOLD",
    description:
      "Discover how CSGOLD guarantees fair play with our Provably Fair system. Verify every game outcome for complete peace of mind. Play with confidence!",
  },
  twitter: {
    card: "summary_large_image",
    title: "Provably Fair - Transparent Gaming | CSGOLD",
    description:
      "Learn about CSGOLD's commitment to fair play through our Provably Fair system. Verify your games and understand the transparency behind every bet!",
  },
  alternates: {
    canonical: "https://csgold.gg/provably-fair",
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

export default function ProvablyFair() {
  return <ProvablyFairClient />;
}
