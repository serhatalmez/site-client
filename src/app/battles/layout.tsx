"use client";

import { useJoinRoom } from "@/hooks/useSocketRoom";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  useJoinRoom("case");

  return <>{children}</>;
}
