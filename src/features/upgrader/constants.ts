import type { UpgraderType } from "./types";

const resultCircleStyles = (type: UpgraderType) => {
  switch (type) {
    case "selected":
      return {
        mainBackground: "linear-gradient(180deg, #FFC91A 0%, #4A402C 100%)",
        middleCircleBackground: "#181A22",
      };
    case "success":
      return {
        mainBackground: "linear-gradient(180deg, #58F67C 0%, #2C4A3D 100%)",
        middleCircleBackground: "#181A22",
      };
    case "fail":
      return {
        mainBackground: "linear-gradient(180deg, #FF4D4D 0%, #4A2C2C 100%)",
        middleCircleBackground: "#181A22",
      };
    default:
      return {
        mainBackground: "linear-gradient(180deg, #393939 0%, #1F1F1F 100%)",
        middleCircleBackground:
          "radial-gradient(50% 50% at 50% 50%, #1C1E27 0%, #15171D 100%)",
      };
  }
};

export { resultCircleStyles };
