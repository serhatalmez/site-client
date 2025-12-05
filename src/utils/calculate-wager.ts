import { MAX_TICKET } from "@/features/upgrader/constants";

import { calculateOdds } from "./calculate-odds";
import getHouseEdge from "./get-house-edge";

const calculateWager = (targetPrice: number, desiredChance: number): number => {
  const edge = getHouseEdge(targetPrice);

  const targetTickets = Math.min(
    80_000,
    Math.max(1_000, Math.round(desiredChance * MAX_TICKET)),
  );


  let amount = (targetTickets * targetPrice) / ((1 - edge) * MAX_TICKET);
  amount = Math.round(amount * 100) / 100;
  let actualTickets = Math.floor(
    calculateOdds(targetPrice, amount) * MAX_TICKET,
  );
  while (actualTickets < 1_000) {
    amount += 0.01;
    actualTickets = Math.floor(calculateOdds(targetPrice, amount) * MAX_TICKET);
  }

  if (actualTickets > 80_000) {
    while (actualTickets > 80_000 && amount > 0) {
      amount -= 0.01;
      actualTickets = Math.floor(
        calculateOdds(targetPrice, amount) * MAX_TICKET,
      );
    }
  }
  
  return Math.round(amount * 100) / 100;
};

export { calculateWager };
