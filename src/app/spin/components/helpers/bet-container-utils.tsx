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
      return "text-[#302100]";
    case ERouletteColors.RED:
      return "text-black";
    case ERouletteColors.BLACK:
      return "text-white";
    case ERouletteColors.BAIT:
      return "text-white";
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

const getGlowColor = (color: ERouletteColors, state: string) => {
  if (state !== "FINISHED") {
    return "bg-light-5";
  }

  switch (color) {
    case ERouletteColors.RED:
      return "bg-light-4";
    case ERouletteColors.BLACK:
      return "bg-[#5059B0]";
    case ERouletteColors.BAIT:
      return "bg-red-3";
    case ERouletteColors.GOLD:
      return "bg-[#AF792D]";
    default:
      return "bg-light-5";
  }
};

export { getBlurColor, getGlowColor, getMultiplierColor, getTextColorForColor };
