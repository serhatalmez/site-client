"use client";

import { BattleContextProvider } from "@/contexts/BattleContext";

export default function CasesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <BattleContextProvider>
      <div className="bg-dark-primary min-h-screen w-full">
        <div className="main-padding mx-auto">{children}</div>
      </div>
    </BattleContextProvider>
  );
}
