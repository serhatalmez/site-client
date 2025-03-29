import type {
  ERouletteColors,
  IRouletteRound,
} from "@/app/spin/constants/types";
import { ERouletteStates } from "@/app/spin/constants/types";
import { numberToColor } from "@/utils/number-to-color";

export const getImagePath = (number: number) => {
  return `https://cdn.csgold.bet/assets/v2/roulette/v2.2/${numberToColor(number)}-counter.svg`;
};

export const getBlurColor = (number: number) => {
  const color = numberToColor(number);

  switch (color) {
    case "bait":
      return "bg-[#D32F2F]";
    case "red":
      return "bg-[#F6F6F6]}";
    case "black":
      return "bg-[#181D25]";

    default:
      return "bg-white";
  }
};

export const calculateColorTotalAmount = (
  color: ERouletteColors,
  winningColor: string,
  round: IRouletteRound,
) => {
  const bets = round.bets[color] || {};
  const amount = Object.keys(bets).reduce((sum, key) => {
    sum += bets[key].amount;
    return sum;
  }, 0);

  return round.state === ERouletteStates.FINISHED
    ? winningColor == color
      ? amount * (color == "GOLD" ? 14 : color == "BAIT" ? 7 : 2)
      : 0
    : amount;
};

export const getBetsWithColor = (
  color: ERouletteColors,
  round: IRouletteRound,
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
