"use client";

import { CoinflipCreate } from "@/components/modals/coinflip-create";
import { CoinFlipInfoModal } from "@/components/modals/coinflip-info";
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
      <CoinFlipInfoModal />
      {openedModals.COINFLIP_CREATE && <CoinflipCreate />}
      {children}
    </CoinflipContextProvider>
  );
}
