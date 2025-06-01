import { sendGTMEvent } from "@next/third-parties/google";

import type { GameType } from "@/features/site/types";
import type { ButtonClickParams } from "@/types/google";

export function trackButtonClick(params: ButtonClickParams): void {
  sendGTMEvent({ event: "button_click", ...params });
}

export function trackBet(
  txId: number,
  houseEdge: number,
  gameType: GameType,
  amount: number,
): void {
  // Exchange rate from COIN to USD
  amount = amount / 1.64;

  sendGTMEvent({
    event: "purchase",
    ecommerce: {
      value: amount * (1 - houseEdge),
      currency: "USD",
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
    },
  });
}
