"use client";

import { CoinflipCreate } from "@/components/Modals/CoinflipCreate/CoinflipCreate";
import { CoinflipContextProvider } from "@/contexts/CoinflipContext";
import { useModalContext } from "@/contexts/ModalContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { openedModals } = useModalContext();

  return (
    <CoinflipContextProvider>
      {openedModals.COINFLIP_CREATE && <CoinflipCreate />}
      {children}
    </CoinflipContextProvider>
  );
}
