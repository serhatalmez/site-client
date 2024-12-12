"use client";

import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";

export function useIsMobile() {
  const { isMobile } = useAppStore(
    useShallow((state) => ({ isMobile: state.isMobile })),
  );

  return isMobile;
}
