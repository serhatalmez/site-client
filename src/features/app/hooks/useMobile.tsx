"use client";

import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "../store";

export function useIsTablet() {
  const isTablet = useAppStore(useShallow((state) => state.isTablet));

  return isTablet;
}
