import { RouletteColorsEnum } from "@/features/spin/types";

const rouletteColors = {
  [RouletteColorsEnum.RED]: {
    name: "T",
    multiplier: 2,
    counterClassName: "bg-[#d6d6d6]",
    counterTextClassName: "text-black",
  },
  [RouletteColorsEnum.BAIT]: {
    name: "BAIT",
    multiplier: 7.5,
    counterClassName: "bg-bait-card",
    counterTextClassName: "text-white",
  },
  [RouletteColorsEnum.GOLD]: {
    name: "GOLD",
    multiplier: 15,
    counterClassName: "bg-yellow-2",
    counterTextClassName: "text-black",
  },
  [RouletteColorsEnum.BLACK]: {
    name: "CT",
    multiplier: 2,
    counterClassName: "bg-[#1a1e27]",
    counterTextClassName: "text-white",
  },
};

export { rouletteColors };
