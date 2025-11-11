import { calculateOdds } from "./calculate-odds";
import { roundToPrecision } from "./round-to-precision";

const calculateWager = (price: number, desiredOdds: number) => {
  const chance = roundToPrecision(
    desiredOdds / (price > 15_000 ? 0.87 : 0.9),
    4,
  );
  const multiplier = roundToPrecision(1 / chance, 4);
  const wager = roundToPrecision(price / multiplier, 2);

  const maxAdjustment = Math.max(price * 0.01, 1);
  const stepSize = Math.max(price * 0.0001, 0.001);

  for (
    let adjustment = 0;
    adjustment <= maxAdjustment;
    adjustment += stepSize
  ) {
    const testWager = roundToPrecision(wager + adjustment, 2);
    const testOdds = calculateOdds(price, testWager);

    if (testOdds >= desiredOdds) {
      return testWager;
    }
  }

  return roundToPrecision(wager, 2);
};

export { calculateWager };
