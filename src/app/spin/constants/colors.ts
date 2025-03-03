import { ERouletteColors } from "@/contexts/RouletteContext/types";

const rouletteColors = {
  [ERouletteColors.RED]: { name: "RED", multiplier: 2 },
  [ERouletteColors.BLACK]: { name: "BLACK", multiplier: 2 },
  [ERouletteColors.GOLD]: { name: "GOLD", multiplier: 14 },
  [ERouletteColors.BAIT]: { name: "BAIT", multiplier: 7 },
};

export { rouletteColors };
