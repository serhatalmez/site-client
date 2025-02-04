"use client";

import { useSocketRoom } from "@/hooks/useSocketRoom";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  useSocketRoom("battles");

  return <>{children}</>;
}
