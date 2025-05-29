"use client";

import { useUsernameChangeCheck } from "@/hooks/useUsernameChangeCheck";

export function UsernameChangeChecker() {
  useUsernameChangeCheck();
  return null;
}
