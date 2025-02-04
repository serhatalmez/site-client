"use client";

import { useEffect } from "react";

import { socket } from "@/config/socket";
import { ERoomType } from "@/constants/rooms";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  useEffect(() => {
    socket.emit("join_room", {
      roomType: ERoomType.SERVICE,
      value: "battles",
    });

    return () => {
      socket.emit("leave_room", {
        roomType: ERoomType.SERVICE,
        value: "battles",
      });
    };
  }, []);

  return <>{children}</>;
}
