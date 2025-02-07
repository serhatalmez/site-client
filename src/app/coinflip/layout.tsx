"use client";

import { CoinflipCreate } from "@/components/modals/coinflip-create";
import { CoinflipContextProvider } from "@/contexts/CoinflipContext";
import { useSocketRoom } from "@/hooks/useSocketRoom";

import { ProvablyFairModal } from "../../components/modals/provably-fair-modal";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  useSocketRoom("coinflip");

  return (
    <CoinflipContextProvider>
      <CoinflipCreate />
      <ProvablyFairModal />
      {children}
    </CoinflipContextProvider>
  );
}
