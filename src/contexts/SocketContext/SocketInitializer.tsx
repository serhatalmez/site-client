"use client";

import { useSocketListeners } from "@/contexts/SocketContext/SocketListeners";

export function SocketInitializer() {
  useSocketListeners();
  return null;
}
