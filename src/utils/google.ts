import type { GameType } from "@/features/site/types";
import type { ButtonClickParams } from "@/types/google";

export function trackButtonClick(params: ButtonClickParams): void {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "button_click", params);
  }
}

export function trackBet(
  txId: number,
  houseEdge: number,
  gameType: GameType,
  amount: number,
): void {
  // Exchange rate from COIN to USD
  amount = amount / 1.64;

  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "purchase", {
      value: amount,
      currency: "USD",
      revenue: amount * (1 - houseEdge),
      transaction_id: txId,
      items: [
        {
          id: `OG-${gameType}`,
          name: gameType,
          category: "House Game",
          quantity: 1,
          price: amount,
        },
      ],
    });
  }
}
