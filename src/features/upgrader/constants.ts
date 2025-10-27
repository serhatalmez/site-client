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

export { FAST_SPIN_DURATION, resultCircleStyles, SPIN_DURATION, WheelColorset };
