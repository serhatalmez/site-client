"use client";

import { CoinflipCreate } from "@/components/modals/coinflip-create";
import { CoinFlipInfoModal } from "@/components/modals/coinflip-info";
import { CoinflipContextProvider } from "@/contexts/CoinflipContext";

import { ProvablyFairModal } from "../../components/modals/provably-fair-modal";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <CoinflipContextProvider>
      <CoinFlipInfoModal />
      <CoinflipCreate />
      <ProvablyFairModal />
      {children}
    </CoinflipContextProvider>
  );
}
