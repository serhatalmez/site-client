import { ERouletteColors } from "@/features/spin/types";

const numberToColor = (num: number): "red" | "black" | "gold" | "bait" => {
  if (num >= 1 && num <= 7) return "red";
  if (num >= 8 && num <= 14) return "black";
  if (num == 15 || num == 16) return "bait";
  return "gold";
};

const colorToNumber = (color: ERouletteColors) => {
  if (color === ERouletteColors.GOLD) return 0;
  if (color === ERouletteColors.RED) return 1;
  if (color === ERouletteColors.BLACK) return 8;
  if (color === ERouletteColors.BAIT) return 15;
  return -1; // Invalid color
};

const numberToBgColor = (num: number, tile?: boolean) => {
  const color = numberToColor(num);

  return colorToClassName(color, tile);
};

const colorToClassName = (
  color: "red" | "black" | "gold" | "bait",
  tile?: boolean,
) => {
  if (color === "red")
    return `bg-[#4F4E5A]/70 border-2 border-transparent hover:border-white/5 hover:bg-[#4F4E5A]`;
  if (color === "black")
    return `bg-[#2A325F]/70 border-2 border-transparent hover:border-white/5 hover:bg-[#2A325F]`;
  if (color === "gold")
    return `bg-[#57452F]/70 border-2 border-transparent hover:border-white/5 hover:bg-[#57452F]`;
  if (color === "bait")
    return `bg-[#673131]/70 border-2 border-transparent hover:border-white/5 hover:bg-[#673131]`;
  return "";
};

export { colorToClassName, colorToNumber, numberToBgColor, numberToColor };
