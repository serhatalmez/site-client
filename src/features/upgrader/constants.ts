import type { UpgraderResultType } from "./types";

const SPIN_DURATION = 8000; // Duration of the wheel spin in milliseconds
const FAST_SPIN_DURATION = 3000; // Duration of the fast spin in milliseconds
const resultCircleStyles = (type: UpgraderResultType) => {
  switch (type) {
    case "selected":
      return {
        mainBackground: "linear-gradient(180deg, #FFC91A 0%, #4A402C 100%)",
        middleCircleBackground: "#181A22",
        circleBackground: "linear-gradient(180deg, #2D2920 0%, #15171E 100%)",
      };
    case "success":
      return {
        mainBackground: "linear-gradient(180deg, #58F67C 0%, #2C4A3D 100%)",
        middleCircleBackground: "#181A22",
        circleBackground: "linear-gradient(180deg, #202D26 0%, #15171E 100%)",
      };
    case "fail":
      return {
        mainBackground: "linear-gradient(180deg, #FF4D4D 0%, #4A2C2C 100%)",
        middleCircleBackground: "#181A22",
        circleBackground: "linear-gradient(180deg, #251717 0%, #15171E 100%)",
      };
    default:
      return {
        mainBackground: "linear-gradient(180deg, #393939 0%, #1F1F1F 100%)",
        middleCircleBackground:
          "radial-gradient(50% 50% at 50% 50%, #1C1E27 0%, #15171D 100%)",
        circleBackground: "linear-gradient(180deg, #20232D 0%, #15171E 100%)",
      };
  }
};

const WheelColorset: Record<UpgraderResultType, Record<1 | 2, string>> = {
  empty: {
    1: "#FFC91A",
    2: "#E4A50C",
  },
  selected: {
    1: "#FFC91A",
    2: "#E4A50C",
  },
  success: {
    1: "#58F67B",
    2: "#3CBF5A",
  },
  fail: {
    1: "#FF4D4D",
    2: "#B14141",
  },
};

export const UPGRADER_QUERY_KEYS = {
  SKINS: "UPGRADER_SKINS",
};

const calculateOdds = (price: number, wager: number) => {
  const multiplier = roundToPrecision(price / wager, 4);
  const chance = roundToPrecision(1 / multiplier, 4);
  const chanceWithHouseEdge = roundToPrecision(
    chance * (1 - (price > 15_000 ? 0.13 : 0.1)),
    4,
  );

  return chanceWithHouseEdge;
};

const roundToPrecision = (num: number, precision: number) => {
  if (typeof num === "string") {
    num = parseFloat(num);
  }

  const factor = Math.pow(10, precision);
  return Math.floor(num * factor) / factor;
};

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

export {
  calculateOdds,
  calculateWager,
  FAST_SPIN_DURATION,
  resultCircleStyles,
  roundToPrecision,
  SPIN_DURATION,
  WheelColorset,
};
