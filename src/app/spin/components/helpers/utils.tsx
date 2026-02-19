import type { RouletteColorsEnum, RouletteRound } from "@/features/spin/types";
import { numberToColor } from "@/utils/number-to-color";

export const getImagePath = (number: number) => {
  const color = numberToColor(number);

  switch (color) {
    case "red":
      return `/assets/spin_tiles/T.png`;
    case "black":
      return `/assets/spin_tiles/CT.png`;
    case "gold":
      return `/assets/spin_tiles/Gold.png`;
    case "bait_red":
      return `/assets/spin_tiles/T_Bait.png`;
    case "bait_black":
      return `/assets/spin_tiles/CT_Bait.png`;
  }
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
