"use client";

import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";

export function useisTablet() {
  const { isTablet } = useAppStore(
    useShallow((state) => ({ isTablet: state.isTablet })),
  );

  return isTablet;
}
