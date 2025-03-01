import type { ButtonClickParams } from "@/types/google";

export function trackButtonClick(params: ButtonClickParams): void {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "button_click", params);
  }
}
