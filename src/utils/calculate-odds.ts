import { MAX_TICKET } from "@/features/upgrader/constants";

import getHouseEdge from "./get-house-edge";

const calculateOdds = (targetPrice: number, betAmount: number): number => {
  if (betAmount <= 0 || targetPrice <= 0) return 0;

  const edge = getHouseEdge(targetPrice);

  const winningTickets = Math.floor(
    (betAmount * (1 - edge) * MAX_TICKET) / targetPrice,
  );

  return winningTickets / MAX_TICKET;
};

export { calculateOdds };
