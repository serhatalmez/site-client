"use client"

import { BattleContextProvider } from "@/contexts/BattleContext";
import { CaseSelector } from "@/app/battles/create/components/CaseSelector";
import {useModalContext} from "@/contexts/ModalContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { toggleModal, openedModals } = useModalContext();

  return (
    <BattleContextProvider>
      {
        openedModals.CASE_SELECTOR && <CaseSelector />
      }
      {children}
    </BattleContextProvider>
  );
}
