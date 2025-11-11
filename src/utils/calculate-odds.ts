import { roundToPrecision } from "./round-to-precision";

const calculateOdds = (price: number, wager: number) => {
  const multiplier = roundToPrecision(price / wager, 4);
  const chance = roundToPrecision(1 / multiplier, 4);
  const chanceWithHouseEdge = roundToPrecision(
    chance * (1 - (price > 15_000 ? 0.13 : 0.1)),
    4,
  );

  return chanceWithHouseEdge;
};

export { calculateOdds };
