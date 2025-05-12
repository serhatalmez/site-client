import { ERouletteColors } from "@/app/spin/constants/types";

const rouletteColors = {
  [ERouletteColors.RED]: {
    name: "RED",
    multiplier: 2,
    counterClassName: "bg-[#d6d6d6]",
    counterTextClassName: "text-black",
    tileImage: "/assets/spin_tiles/T.webp",
  },
  [ERouletteColors.BLACK]: {
    name: "BLACK",
    multiplier: 2,
    counterClassName: "bg-[#1a1e27]",
    counterTextClassName: "text-white",
    tileImage: "/assets/spin_tiles/CT.webp",
  },
  [ERouletteColors.GOLD]: {
    name: "GOLD",
    multiplier: 14,
    counterClassName: "bg-yellow-2",
    counterTextClassName: "text-black",
    tileImage: "/assets/spin_tiles/Gold.webp",
  },
  [ERouletteColors.BAIT]: {
    name: "BAIT",
    multiplier: 7,
    counterClassName: "bg-bait-card",
    counterTextClassName: "text-white",
    tileImage: "/assets/spin_tiles/Red.webp",
  },
};

export { rouletteColors };
