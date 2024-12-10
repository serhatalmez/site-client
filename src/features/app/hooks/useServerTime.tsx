"use client";

import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";

export function useServerTime() {
  const { getServerTime } = useAppStore(
    useShallow((state) => ({ getServerTime: state.getServerTime })),
  );

  return getServerTime;
}
