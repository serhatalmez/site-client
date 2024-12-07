"use client";

import { CaseSelector } from "@/app/battles/create/components/case-selector";
import { CaseBattlesInfoModal } from "@/components/modals/battle-info-card";
import { CaseInspector } from "@/components/modals/case-inspector";
import { BattleContextProvider } from "@/contexts/BattleContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <BattleContextProvider>
      <CaseInspector />
      <CaseBattlesInfoModal />
      <CaseSelector />
      {children}
    </BattleContextProvider>
  );
}
