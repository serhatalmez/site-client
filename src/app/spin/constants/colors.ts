import { RouletteColorsEnum } from "@/features/spin/types";

const rouletteColors = {
  [RouletteColorsEnum.RED]: {
    name: "T",
    multiplier: 2,
    counterClassName: "bg-[#d6d6d6]",
    counterTextClassName: "text-black",
    tileImage: "/assets/spin_tiles/T.webp",
  },
  [RouletteColorsEnum.BLACK]: {
    name: "CT",
    multiplier: 2,
    counterClassName: "bg-[#1a1e27]",
    counterTextClassName: "text-white",
    tileImage: "/assets/spin_tiles/CT.webp",
  },
  [RouletteColorsEnum.GOLD]: {
    name: "GOLD",
    multiplier: 15,
    counterClassName: "bg-yellow-2",
    counterTextClassName: "text-black",
    tileImage: "/assets/spin_tiles/Gold.webp",
  },
  [RouletteColorsEnum.BAIT]: {
    name: "BAIT",
    multiplier: 7.5,
    counterClassName: "bg-bait-card",
    counterTextClassName: "text-white",
    tileImage: "/assets/spin_tiles/Red.webp",
  },
};

export { rouletteColors };
