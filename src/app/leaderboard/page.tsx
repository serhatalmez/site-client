import type { Metadata } from "next";

import LeaderBoardClient from "./components/leaderboard-client";

export const metadata: Metadata = {
  title: "Leaderboard | Compete for Weekly Prizes | CSGOLD",
  description:
    "Check out the CSGOLD Leaderboard to see where you rank. Wager the most to claim the top prize each week. Compete, climb, and win big!",
  keywords:
    "CSGOLD leaderboard, weekly prizes, top wagers, CSGO gambling leaderboard, compete for rewards, leaderboard ranking",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://csgold.gg/leaderboard",
    siteName: "CSGOLD",
    title: "Leaderboard - Compete for Weekly Prizes | CSGOLD",
    description:
      "Track your progress on the CSGOLD Leaderboard. The highest wagers win the biggest prizes weekly. See if you can claim the top spot!",
  },
  twitter: {
    card: "summary_large_image",
    title: "Leaderboard - Compete for Weekly Prizes | CSGOLD",
    description:
      "Join the CSGOLD Leaderboard race. Wager more to aim for the top prize every week. Check your rank and compete for glory and rewards!",
  },
  alternates: {
    canonical: "https://csgold.gg/leaderboard",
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

export default LeaderBoardPage;
export default function LeaderBoardPage() {
  return <LeaderBoardClient />;
}
