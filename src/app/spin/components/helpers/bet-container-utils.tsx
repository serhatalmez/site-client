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

const getTextForColor = (color: ERouletteColors) => {
  switch (color) {
    case ERouletteColors.GOLD:
      return "Play Gold";
    case ERouletteColors.RED:
      return "Play White";
    case ERouletteColors.BLACK:
      return "Play Black";
    case ERouletteColors.BAIT:
      return "Play Inferno";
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

export {
  getBlurColor,
  getMultiplierColor,
  getTextColorForColor,
  getTextForColor,
};
