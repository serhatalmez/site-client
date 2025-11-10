import { RouletteColorsEnum } from "@/features/spin/types";

const getMultiplierColor = (color: RouletteColorsEnum) => {
  switch (color) {
    case RouletteColorsEnum.GOLD:
      return "text-[#FFC178]";
    case RouletteColorsEnum.RED:
      return "text-[#EBEBEB]";
    case RouletteColorsEnum.BLACK:
      return "text-[#8A9BFF]";
    case RouletteColorsEnum.BAIT:
      return "text-[#E25D5D]";
  }
};

const getGlowColor = (
  color: RouletteColorsEnum,
  state: string,
  isMobile?: boolean,
) => {
  if (state !== "FINISHED") {
    return "bg-light-3";
  }

  switch (color) {
    case RouletteColorsEnum.RED:
      return "bg-light-3";
    case RouletteColorsEnum.BLACK:
      if (isMobile) {
        return "bg-[#444BB2]";
      } else {
        return "bg-[#5059B0]";
      }
    case RouletteColorsEnum.BAIT:
      if (isMobile) {
        return "bg-[#8B4646]";
      } else {
        return "bg-red-3";
      }
    case RouletteColorsEnum.GOLD:
      if (isMobile) {
        return "bg-[#82642D]";
      } else {
        return "bg-[#AF792D]";
      }
    default:
      return "bg-light-3";
  }
};

export { getGlowColor, getMultiplierColor };
