import { BattleContextProvider } from "@/contexts/BattleContext";
import { CaseSelector } from "@/app/battles/create/components/CaseSelector";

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
