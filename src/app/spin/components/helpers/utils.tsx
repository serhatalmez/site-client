import type { RouletteColorsEnum, RouletteRound } from "@/features/spin/types";
import { RouletteStatesEnum } from "@/features/spin/types";
import { numberToColor } from "@/utils/number-to-color";

export const getImagePath = (number: number) => {
  const color = numberToColor(number);

  switch (color) {
    case "red":
      return `/assets/spin_tiles/T.webp`;
    case "black":
      return `/assets/spin_tiles/CT.webp`;
    case "gold":
      return `/assets/spin_tiles/Gold.webp`;
    case "bait_red":
      return `/assets/spin_tiles/T_Bait.webp`;
    case "bait_black":
      return `/assets/spin_tiles/CT_Bait.webp`;
  }
};

export const getBlurColor = (number: number) => {
  const color = numberToColor(number);

  switch (color) {
    case "bait_red":
      return "bg-[#F6F6F6]";
    case "bait_black":
      return "bg-[#181D25]";
    case "red":
      return "bg-[#F6F6F6]}";
    case "black":
      return "bg-[#181D25]";

    default:
      return "bg-white";
  }
};

export const calculateColorTotalAmount = (
  color: RouletteColorsEnum,
  winningColor: string,
  round: RouletteRound,
) => {
  const bets = round.bets[color] || {};
  const amount = Object.keys(bets).reduce((sum, key) => {
    sum += bets[key].amount;
    return sum;
  }, 0);

  return round.state === RouletteStatesEnum.FINISHED
    ? winningColor == color
      ? amount * (color == "GOLD" ? 14 : color == "BAIT" ? 7 : 2)
      : 0
    : amount;
};

export const getBetsWithColor = (
  color: RouletteColorsEnum,
  round: RouletteRound,
) => {
  const bets = round.bets[color] || {};

  // sorting by is user owner of the bet and after that it should be based on the amount
  return Object.keys(bets)
    .map((key) => bets[key])
    .sort((a, b) => {
      // if (a.id === me?.id ) return -1;
      return b.amount - a.amount;
    });
};
