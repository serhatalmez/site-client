import seedrandom from "seedrandom";

import type {
  CaseSkinInterface,
  CaseWithSkinsInterface,
} from "@/features/battles/types";
import { getPriceColorKey, PRICE_COLORS } from "@/utils/price-to-color";

const SPINNER_CONSTANTS = {
  ACTIVE_ITEMS: 10,
  START_INDEX: 6,
  GAP: 4,
  ITEM_SIZE_MOBILE: 72,
  ITEM_SIZE_DESKTOP: 108,
  TOTAL_TICKETS: 100000,
  NUMBER_OF_ITEMS: 60,
  NUMBER_OF_ITEMS_FAST: 30,

  RUNNING_DURATION: 4, // seconds for running animation
  CORRECTION_DURATION: 0.1, // seconds for correction
  DISPLAY_DURATION: 5000, // ms to display winning item
  // Fast spin constants
  FAST_RUNNING_DURATION: 2, // seconds for running animation (40% of normal)
  FAST_CORRECTION_DURATION: 0.1, // seconds for correction (70% of normal)
  FAST_DISPLAY_DURATION: 2000, // ms to display winning item (40% of normal)
} as const;

interface GenerateItemsConfig {
  seed: string;
  crate: CaseWithSkinsInterface;
  isGoldenRound?: boolean;
  isGoldenActive: boolean;
  isFastSpin?: boolean;
}

const GOLD_DUMMY_ITEM: CaseSkinInterface = {
  odds: 0,
  ticketEnd: 0,
  ticketStart: 0,
  id: -1,
  name: "Gold",
  imageUrl: "/assets/battles/videoframe_0.png",
  price: 0,
  color: PRICE_COLORS.ORANGE,
};

const shouldUseGoldItem = (
  item: CaseSkinInterface,
  cratePrice: number,
): boolean => {
  return item.price >= cratePrice * 3;
};

const generateItems = ({
  seed,
  crate,
  isGoldenRound = false,
  isGoldenActive = false,
  isFastSpin = false,
}: GenerateItemsConfig): CaseSkinInterface[] => {
  let items = crate.skins;

  if (isGoldenRound) {
    items = crate.skins.filter((item) => item.price >= crate.price! * 3);
    // If no items qualify for golden round, fall back to normal items to avoid undefined entries
    if (items.length === 0) {
      items = crate.skins;
    }
  }

  // Calculate total tickets from the filtered items
  const totalTickets = isGoldenRound
    ? items.reduce((sum, item) => sum + (item.ticketEnd - item.ticketStart), 0)
    : SPINNER_CONSTANTS.TOTAL_TICKETS;

  const generatedItems = Array.from(
    {
      length: isFastSpin
        ? SPINNER_CONSTANTS.NUMBER_OF_ITEMS_FAST
        : SPINNER_CONSTANTS.NUMBER_OF_ITEMS,
    },
    (_, index) => {
      // Generate deterministic random number for this position
      const positionSeed = `${seed}-position-${index}`;
      const positionRng = seedrandom(positionSeed);
      const randomNumber = positionRng();

      // Select item based on weighted probabilities
      let cumulativeWeight = 0;
      for (const item of items) {
        const itemWeight = (item.ticketEnd - item.ticketStart) / totalTickets;
        cumulativeWeight += itemWeight;

        if (randomNumber <= cumulativeWeight) {
          if (
            isGoldenActive &&
            !isGoldenRound &&
            shouldUseGoldItem(item, crate.price!)
          ) {
            return GOLD_DUMMY_ITEM;
          }

          item.color = getPriceColorKey(item.price, crate.price!);

          return item;
        }
      }

      return items[0];
    },
  );

  return generatedItems;
};

export { shouldUseGoldItem, generateItems, GOLD_DUMMY_ITEM, SPINNER_CONSTANTS };
