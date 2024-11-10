"use client";

import { BattleContextProvider } from "@/contexts/BattleContext";
import { useModalContext } from "@/contexts/ModalContext";
import { CaseSelector } from "@/app/battles/create/components/CaseSelector";

export default function CasesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { openedModals } = useModalContext();

  return (
    <BattleContextProvider>
      <div className="bg-dark-primary min-h-screen">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {openedModals.CASE_SELECTOR && <CaseSelector />}
          {children}
        </div>
      </div>
    </BattleContextProvider>
  );
}
