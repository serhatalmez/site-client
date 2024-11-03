"use client";

import { CaseSelector } from "@/app/battles/create/components/CaseSelector";
import { BattleContextProvider } from "@/contexts/BattleContext";
import { useModalContext } from "@/contexts/ModalContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { openedModals } = useModalContext();

  return (
    <BattleContextProvider>
      {openedModals.CASE_SELECTOR && <CaseSelector />}
      {children}
    </BattleContextProvider>
  );
}
