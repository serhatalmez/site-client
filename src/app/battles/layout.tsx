"use client";

import { CaseSelector } from "@/app/battles/create/components/case-selector";
import { CaseBattlesInfoModal } from "@/components/modals/battle-info-card";
import { CaseInspector } from "@/components/modals/case-inspector";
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
      <CaseInspector />
      <CaseBattlesInfoModal />
      {openedModals.CASE_SELECTOR && <CaseSelector />}
      {children}
    </BattleContextProvider>
  );
}
