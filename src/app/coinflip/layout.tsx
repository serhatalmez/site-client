"use client";

import { CoinflipCreate } from "@/components/modals/coinflip-create";
import { CoinFlipInfoModal } from "@/components/modals/coinflip-info";
import { CoinflipContextProvider } from "@/contexts/CoinflipContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <CoinflipContextProvider>
      <CoinFlipInfoModal />
      <CoinflipCreate />
      {children}
    </CoinflipContextProvider>
  );
}
