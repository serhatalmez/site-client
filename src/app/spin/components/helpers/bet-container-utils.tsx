import { RouletteColorsEnum } from "@/features/spin/types";

const getMultiplierColor = (color: RouletteColorsEnum) => {
  switch (color) {
    case RouletteColorsEnum.GOLD:
      return "text-[#00FF6A]";
    case RouletteColorsEnum.RED:
      return "text-[#EBEBEB]";
    case RouletteColorsEnum.BLACK:
      return "text-[#78797A]";
    case RouletteColorsEnum.BAIT:
      return "text-[#843DDD]";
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
      return "bg-light-1";
    case RouletteColorsEnum.BLACK:
      return "bg-[#505050]";
    case RouletteColorsEnum.BAIT:
      return "bg-[#A65BFF]";
    case RouletteColorsEnum.GOLD:
      return "bg-[#00FFAE]";
    default:
      return "bg-light-1";
  }
};

export { getGlowColor, getMultiplierColor };

