import { BattleContextProvider } from "@/contexts/BattleContext";
import { CaseSelector } from "@/app/battles/Create/components/CaseSelector";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <BattleContextProvider>
      <CaseSelector />
      {children}
    </BattleContextProvider>
  );
}
