type AdventPrizeType = "COINS" | "RAFFLE_TICKETS" | "DEPOSIT_BONUS" | "MYSTERY";

interface AdventItemInterface {
  odds: number;
  imageUrl: string;
  ticketStart: number;
  ticketEnd: number;
  prize: number;
  type: AdventPrizeType;
  name: string;
}

interface AdventDayInterface {
  prize: number;
  prizeType: AdventPrizeType;
  date: string;
}

export type { AdventDayInterface, AdventItemInterface, AdventPrizeType };
