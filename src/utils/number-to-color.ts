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
    return `bg-white-card border border-[#D6D6D6] ${tile ? "shadow-white-card-tile" : "shadow-white-card"}`;
  if (color === "black")
    return `bg-dark-card border border-[#2D3443] ${tile ? "shadow-dark-card-tile" : "shadow-dark-card"}`;
  if (color === "gold")
    return `bg-gold-card border border-[#FEDF78] ${tile ? "shadow-gold-card-tile" : "shadow-gold-card"}`;
  if (color === "bait")
    return `bg-bait-card border border-[#E17070] ${tile ? "shadow-bait-card-tile" : "shadow-bait-card"}`;
  return "";
};

export { colorToClassName, colorToNumber, numberToBgColor, numberToColor };
