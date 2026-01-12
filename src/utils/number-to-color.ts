import { RouletteColorsEnum } from "@/features/spin/types";

const numberToColor = (
  num: number,
): "red" | "black" | "gold" | "bait_black" | "bait_red" => {
  if (num >= 1 && num <= 7) return "red";
  if (num >= 8 && num <= 14) return "black";
  if (num == 15) return "bait_red";
  if (num == 16) return "bait_black";
  return "gold";
};

const numberToColorWihoutBait = (num: number): "red" | "black" | "gold" => {
  if (num >= 1 && num <= 7) return "red";
  if (num >= 8 && num <= 14) return "black";
  if (num == 15) return "red";
  if (num == 16) return "black";
  return "gold";
};

export const getBaitAdditionalColor = (rollIndex: number): string | null => {
  if (rollIndex === 15) return "RED";
  if (rollIndex === 16) return "BLACK";
  return null;
};
const colorToNumber = (color: RouletteColorsEnum) => {
  if (color === RouletteColorsEnum.GOLD) return 0;
  if (color === RouletteColorsEnum.RED) return 1;
  if (color === RouletteColorsEnum.BLACK) return 8;
  if (color === RouletteColorsEnum.BAIT) return 15;
  return -1; // Invalid color
};

const colorToClassName = (color: "red" | "black" | "gold" | "bait") => {
  if (color === "red")
    return `bg-[#5B5B5B]/50 border-2 border-transparent hover:border-white/5 hover:bg-[#5B5B5B]/70`;
  if (color === "black")
    return `bg-[#30363A]/50 border-2 border-transparent hover:border-white/5 hover:bg-[#30363A]/70`;
  if (color === "gold")
    return `bg-[#2F5749]/50 border-2 border-transparent hover:border-white/5 hover:bg-[#4e7064]`;
  if (color === "bait")
    return `bg-[#292141]/50 border-2 border-transparent hover:border-white/5 hover:bg-[#292141]/70`;
  return "";
};

const colorToTileImageBorderClassName = (
  color: "red" | "black" | "gold" | "bait",
) => {
  if (color === "red")
    return `border-[#313341] border-2 group-hover:border-[#4F4E5A]/70`;
  if (color === "black")
    return `border-[#222539] border-2 group-hover:border-[#2A325F]/70`;
  if (color === "bait")
    return `border-[#382323] border-2 group-hover:border-[#673131]/70`;
  return "";
};

const colorToPlayedClassName = (color: "red" | "black" | "gold" | "bait") => {
  if (color === "red")
    return `bg-[#5B5B5B] border-[#FFFFFF]/50 hover:bg-[#B4B2C3]`;
  if (color === "black")
    return `bg-[#30363A] border-[#7B91FF]/50 hover:bg-[#4150A8]`;
  if (color === "gold")
    return `bg-[#2F5749] border-[#FFE2C1]/50 hover:bg-[#4e7064]`;
  if (color === "bait")
    return `bg-[#292141] border-[#E26565]/50 hover:bg-[#E14141]`;
  return "";
};

export {
  colorToClassName,
  colorToNumber,
  colorToPlayedClassName,
  colorToTileImageBorderClassName,
  numberToColor,
  numberToColorWihoutBait
};

