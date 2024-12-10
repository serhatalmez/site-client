import "./page.css";

import type { Metadata } from "next";

import { getActiveBattles } from "@/features/battles/domain";

import { BattlesClient } from "./components/battles-client";

export const metadata: Metadata = {
  title: "Battles",
  description: "Compete against other players in CSGOLD battles.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://csgold.gg/battles",
    siteName: "CSGOLD",
    title: "Battles",
    description: "Compete against other players in CSGOLD battles.",
  },
};

export default async function BattlesPage() {
  const initialBattles = await getActiveBattles();

  return (
    <div className="main-padding flex w-full flex-col justify-center">
      <BattlesClient initialData={initialBattles} />
    </div>
  );
}
