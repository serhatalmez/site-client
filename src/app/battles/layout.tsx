"use client";

import { CaseBattlesInfoModal } from "@/components/modals/battle-info-card";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <CaseBattlesInfoModal />
      {children}
    </>
  );
}
