"use client";

import { BattleContextProvider } from "@/contexts/BattleContext";

export default function CasesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <BattleContextProvider>
      <div className="bg-dark-primary min-h-screen">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
      </div>
    </BattleContextProvider>
  );
}
