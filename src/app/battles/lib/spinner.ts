import seedrandom from "seedrandom";

import type {
  CaseSkinInterface,
  CaseWithSkinsInterface,
} from "@/features/battles/types";
import { PRICE_COLORS } from "@/utils/price-to-color";

const SPINNER_CONSTANTS = {
  ACTIVE_ITEMS: 10,
  GAP: 0, // gap-12 in Tailwind (12 * 4 = 48px)
  ITEM_SIZE_MOBILE: 72,
  ITEM_SIZE_DESKTOP: 120,
  TOTAL_TICKETS: 100000,
  NUMBER_OF_ITEMS: 70,
  SOUND_THROTTLE: 60,
  // Animation constants
  IDLE_START_INDEX: 6, // 10th item (index 9)
  IDLE_END_INDEX: 20, // 40th item (index 39)
  CYCLE_BUFFER: 6, // Items to duplicate for seamless cycling

  IDLE_DURATION: 120, // seconds for full cycle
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

const generateIdleItems = ({
  oldItems,
  winningIndex,
}: {
  oldItems: CaseSkinInterface[];
  winningIndex: number;
}): CaseSkinInterface[] => {
  const newItems = [...oldItems];

  // Place winning item at idle center (IDLE_START_INDEX = 9)
  newItems[SPINNER_CONSTANTS.IDLE_START_INDEX] = oldItems[winningIndex];

  // Place surrounding items from the old list around the idle center
  for (let i = 1; i <= SPINNER_CONSTANTS.CYCLE_BUFFER; i++) {
    // Left side of winning item
    const leftSourceIndex =
      (winningIndex - i + SPINNER_CONSTANTS.NUMBER_OF_ITEMS) %
      SPINNER_CONSTANTS.NUMBER_OF_ITEMS;
    const leftTargetIndex = SPINNER_CONSTANTS.IDLE_START_INDEX - i;
    if (leftTargetIndex >= 0) {
      newItems[leftTargetIndex] = oldItems[leftSourceIndex];
    }

    // Right side of winning item
    const rightSourceIndex =
      (winningIndex + i) % SPINNER_CONSTANTS.NUMBER_OF_ITEMS;
    const rightTargetIndex = SPINNER_CONSTANTS.IDLE_START_INDEX + i;
    if (rightTargetIndex < SPINNER_CONSTANTS.NUMBER_OF_ITEMS) {
      newItems[rightTargetIndex] = oldItems[rightSourceIndex];
    }
  }

  return newItems;
};

const generateItems = ({
  seed,
  crate,
  isGoldenRound = false,
  isGoldenActive = false,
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
    { length: SPINNER_CONSTANTS.NUMBER_OF_ITEMS },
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

          return item;
        }
      }

      return items[0];
    },
  );

  // Ensure seamless cycling: items 5-13 should match items 35-43
  const { IDLE_START_INDEX, IDLE_END_INDEX, CYCLE_BUFFER } = SPINNER_CONSTANTS;

  // Make items around start (5-13) match items around end (35-43) for seamless cycling
  for (let i = 0; i < CYCLE_BUFFER * 2 + 1; i++) {
    const startBoundaryIndex = IDLE_START_INDEX - CYCLE_BUFFER + i; // 5, 6, 7, 8, 9, 10, 11, 12, 13
    const endBoundaryIndex = IDLE_END_INDEX - CYCLE_BUFFER + i; // 35, 36, 37, 38, 39, 40, 41, 42, 43

    if (
      startBoundaryIndex >= 0 &&
      startBoundaryIndex < SPINNER_CONSTANTS.NUMBER_OF_ITEMS &&
      endBoundaryIndex >= 0 &&
      endBoundaryIndex < SPINNER_CONSTANTS.NUMBER_OF_ITEMS
    ) {
      // Copy the pattern from start boundary to end boundary for seamless loop
      generatedItems[endBoundaryIndex] = generatedItems[startBoundaryIndex];
    }
  }

  return generatedItems;
};

export {
  generateIdleItems,
  generateItems,
  GOLD_DUMMY_ITEM,
  shouldUseGoldItem,
  SPINNER_CONSTANTS,
};
