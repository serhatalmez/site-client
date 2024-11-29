"use client";

import { BattleContextProvider } from "@/contexts/BattleContext";

export default function CasesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <BattleContextProvider>
      <div className="w-full min-h-screen bg-dark-primary">
        <div className="mx-auto main-padding">{children}</div>
      </div>
    </BattleContextProvider>
  );
}
