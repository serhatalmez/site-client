import { RouletteColorsEnum } from "@/features/spin/types";

const numberToColor = (num: number): "red" | "black" | "gold" | "bait" => {
  if (num >= 1 && num <= 7) return "red";
  if (num >= 8 && num <= 14) return "black";
  if (num == 15 || num == 16) return "bait";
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

const numberToBgColor = (num: number, tile?: boolean) => {
  const color = numberToColor(num);

  return colorToClassName(color, tile);
};

const colorToClassName = (
  color: "red" | "black" | "gold" | "bait",
  tile?: boolean,
) => {
  if (color === "red")
    return `bg-[#313341] border-2 border-transparent hover:border-white/5 hover:bg-[#4F4E5A]/70`;
  if (color === "black")
    return `bg-[#222539] border-2 border-transparent hover:border-white/5 hover:bg-[#2A325F]/70`;
  if (color === "gold")
    return `bg-[#393025] border-2 border-transparent hover:border-white/5 hover:bg-[#57452F]/70`;
  if (color === "bait")
    return `bg-[#382323] border-2 border-transparent hover:border-white/5 hover:bg-[#673131]/70`;
  return "";
};

const colorToPlayedClassName = (color: "red" | "black" | "gold" | "bait") => {
  if (color === "red")
    return `bg-[#B4B2C3] border-[#FFFFFF]/50 hover:bg-[#B4B2C3] hover:border-[#FFFFFF]/50`;
  if (color === "black")
    return `bg-[#4150A8] border-[#7B91FF]/50 hover:bg-[#4150A8] hover:border-[#7B91FF]/50`;
  if (color === "gold")
    return `bg-[#E69F4B] border-[#FFE2C1]/50 hover:bg-[#E69F4B] hover:border-[#FFE2C1]/50`;
  if (color === "bait")
    return `bg-[#E14141] border-[#E26565]/50 hover:bg-[#E14141] hover:border-[#E26565]/50`;
  return "";
};

function colorToConfetti(color: RouletteColorsEnum) {
  switch (color) {
    case RouletteColorsEnum.RED:
      return "#ffffff";
    case RouletteColorsEnum.BLACK:
      return "#424A97";
    case RouletteColorsEnum.GOLD:
      return "#FFC537";
    case RouletteColorsEnum.BAIT:
      return "#FF4D4D";
    default:
      return "#ffffff";
  }
}

export {
  colorToClassName,
  colorToConfetti,
  colorToNumber,
  colorToPlayedClassName,
  numberToBgColor,
  numberToColor,
};
