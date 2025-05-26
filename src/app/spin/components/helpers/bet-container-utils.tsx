import { ERouletteColors } from "@/app/spin/constants/types";

const getTextColorForColor = (color: ERouletteColors) => {
  switch (color) {
    case ERouletteColors.GOLD:
      return "text-[#302100]";
    case ERouletteColors.RED:
      return "text-black";
    case ERouletteColors.BLACK:
      return "text-white";
    case ERouletteColors.BAIT:
      return "text-white";
  }
};

const getMultiplierColor = (color: ERouletteColors) => {
  switch (color) {
    case ERouletteColors.GOLD:
      return "text-[#FFC178]";
    case ERouletteColors.RED:
      return "text-[#EBEBEB]";
    case ERouletteColors.BLACK:
      return "text-[#8A9BFF]";
    case ERouletteColors.BAIT:
      return "text-[#E25D5D]";
  }
};

const getBlurColor = (color: ERouletteColors) => {
  switch (color) {
    case ERouletteColors.RED:
      return "bg-white";
    case ERouletteColors.BLACK:
      return "bg-[#343940]";
    case ERouletteColors.BAIT:
      return "bg-red-400";
    default:
      return "bg-white";
  }
};

const getGlowColor = (
  color: ERouletteColors,
  state: string,
  isMobile?: boolean,
) => {
  if (state !== "FINISHED") {
    return "bg-light-5";
  }

  switch (color) {
    case ERouletteColors.RED:
      return "bg-light-5";
    case ERouletteColors.BLACK:
      if (isMobile) {
        return "bg-[#444BB2]";
      } else {
        return "bg-[#5059B0]";
      }
    case ERouletteColors.BAIT:
      if (isMobile) {
        return "bg-[#8B4646]";
      } else {
        return "bg-red-3";
      }
    case ERouletteColors.GOLD:
      if (isMobile) {
        return "bg-[#82642D]";
      } else {
        return "bg-[#AF792D]";
      }
    default:
      return "bg-light-5";
  }
};

export { getBlurColor, getGlowColor, getMultiplierColor, getTextColorForColor };
