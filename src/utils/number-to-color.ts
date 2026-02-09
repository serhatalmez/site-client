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
    return `bg-[#5B5B5B] border-2 border-transparent has-placed:border-white/10 disabled:opacity-10 hover:bg-[#767676]`;
  if (color === "black")
    return `bg-[#30363A] border-2 border-transparent has-placed:border-white/10 disabled:opacity-10 hover:bg-[#3E454A]  `;
  if (color === "gold")
    return `bg-[#2F5749]/50 border-2 border-transparent has-placed:border-white/10 disabled:opacity-10 hover:bg-[#4e7064]`;
  if (color === "bait")
    return `bg-[#292141]/50 border-2 border-transparent has-placed:border-white/10 disabled:opacity-10 hover:bg-[#292141]/70`;
  return "";
};

export {
  colorToClassName,
  colorToNumber,
  numberToColor,
  numberToColorWihoutBait,
};
