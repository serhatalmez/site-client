import seedrandom from "seedrandom";

import type { ICase, ICaseSkin } from "@/features/battles/types";
import { SOUND_KEYS } from "@/features/sound/type";

interface WinningAnimationConfig {
  winningItem: ICaseSkin;
  currentCasePrice: number;
  isGoldenSpinEnabled?: boolean;
  setTransitionGold: (value: boolean) => void;
  playSound: (sound: keyof typeof SOUND_KEYS) => void;
}

const ANIMATION_TIMING = {
  GOLDEN_TRANSITION: 3422,
  GOLDEN_SPIN: 3480,
} as const;

const CONSTANTS = {
  NUMBER_OF_ITEMS: 40,
  WINNING_TILE: 35,
  TOTAL_TICKETS: 100000,
} as const;

interface GenerateItemsConfig {
  seed: string;
  winningItem: ICaseSkin;
  currentCase: ICase;
  isGoldenSpinEnabled?: boolean;
}

/**
 * Generates a golden dummy item for special spins
 */
const GOLD_DUMMY_ITEM: ICaseSkin = {
  odds: 0,
  ticketEnd: 0,
  ticketStart: 0,
  id: -1,
  name: "Gold",
  imageUrl: "/assets/v2/battle/golden_spin.webp",
  rarity: "rare",
  price: 0,
};

/**
 * Determines if an item should be replaced with a golden item
 */
const shouldUseGoldItem = (
  item: ICaseSkin,
  cratePrice: number,
  isGoldenSpinEnabled?: boolean,
): boolean => {
  if (!isGoldenSpinEnabled) return false;
  return item.price >= cratePrice * 3;
};

/**
 * Generates items for the spinner based on case probabilities
 */
const generateItems = ({
  seed,
  winningItem,
  currentCase,
  isGoldenSpinEnabled = false,
}: GenerateItemsConfig): ICaseSkin[] => {
  return Array.from({ length: CONSTANTS.NUMBER_OF_ITEMS }, (_, index) => {
    // Handle winning tile separately to ensure consistency
    if (index === CONSTANTS.WINNING_TILE) {
      if (isGoldenSpinEnabled && currentCase.price) {
        return shouldUseGoldItem(winningItem, currentCase.price)
          ? GOLD_DUMMY_ITEM
          : winningItem;
      }
      return winningItem;
    }

    // Generate deterministic random number for this position
    const positionSeed = `${seed}-position-${index}`;
    const positionRng = seedrandom(positionSeed);
    const randomNumber = positionRng();

    // Select item based on weighted probabilities
    let cumulativeWeight = 0;
    for (const item of currentCase.skins) {
      const itemWeight =
        (item.ticketEnd - item.ticketStart) / CONSTANTS.TOTAL_TICKETS;
      cumulativeWeight += itemWeight;

      if (randomNumber <= cumulativeWeight) {
        // Check if this item should be replaced with a golden item
        if (
          shouldUseGoldItem(item, currentCase.price ?? 0, isGoldenSpinEnabled)
        ) {
          return GOLD_DUMMY_ITEM;
        }
        return item;
      }
    }

    // Fallback to first item if nothing was selected (shouldn't normally happen)
    return currentCase.skins[0];
  });
};

/**
 * Generates golden items for special spins
 */
const generateGoldenItems = ({
  seed,
  winningItem,
  currentCase,
}: GenerateItemsConfig): ICaseSkin[] => {
  if (!currentCase.price) return [];

  // Filter items that qualify for golden spin
  const goldenItems = currentCase.skins.filter(
    (item) => item.price >= currentCase.price! * 3,
  );

  if (goldenItems.length === 0) return [];

  return Array.from({ length: CONSTANTS.NUMBER_OF_ITEMS }, (_, index) => {
    // Handle winning tile
    if (index === CONSTANTS.WINNING_TILE) {
      return winningItem;
    }

    // Generate deterministic random number
    const positionSeed = `${seed}-position-${index}`;
    const positionRng = seedrandom(positionSeed);
    const randomNumber = positionRng();

    // Calculate total weight for normalization
    const totalWeight = goldenItems.reduce(
      (sum, item) => sum + (item.ticketEnd - item.ticketStart),
      0,
    );

    // Select item based on normalized weights
    let cumulativeWeight = 0;
    for (const item of goldenItems) {
      const normalizedWeight =
        (item.ticketEnd - item.ticketStart) / totalWeight;
      cumulativeWeight += normalizedWeight;

      if (randomNumber <= cumulativeWeight) {
        return item;
      }
    }

    // Fallback to random golden item
    const fallbackIndex = Math.floor(randomNumber * goldenItems.length);
    return goldenItems[fallbackIndex];
  });
};

/**
 * Handles the winning animation sequence including golden transitions
 */
const handleWinningAnimation = async ({
  winningItem,
  currentCasePrice,
  isGoldenSpinEnabled = false,
  setTransitionGold,
  playSound,
}: WinningAnimationConfig): Promise<void> => {
  // Regular win (non-golden or not qualifying for golden)
  if (!isGoldenSpinEnabled || !(winningItem.price >= currentCasePrice * 3)) {
    playSound(SOUND_KEYS.GOLD_BAG);
    return;
  }

  // Golden spin sequence
  setTransitionGold(true);
  playSound(SOUND_KEYS.GOLD_SPIN);

  // // Reset golden transition after animation
  // setTimeout(() => {
  //   setTransitionGold(false);
  // }, ANIMATION_TIMING.GOLDEN_TRANSITION);

  // // Show final winning item after golden spin
  // setTimeout(() => {
  //   setWinningItem(winningItem);
  //   playSound(SOUND_KEYS.GOLD_BAG);
  // }, ANIMATION_TIMING.GOLDEN_SPIN);
};

/**
 * Creates a debounced version of the sound playing function
 */
const createDebouncedSound = (
  playSound: (sound: keyof typeof SOUND_KEYS) => void,
  delay: number = 60,
) => {
  let lastPlayed = 0;

  return (sound: keyof typeof SOUND_KEYS) => {
    const now = Date.now();
    if (now - lastPlayed >= delay) {
      playSound(sound);
      lastPlayed = now;
    }
  };
};

/**
 * Handles sound effects during spinner animation
 */
const handleSpinnerSounds = ({
  newTile,
  currentTile,
  seat,
  goldSpinSoundSeat,
  playSound,
}: {
  newTile: number;
  currentTile: number;
  seat: number;
  goldSpinSoundSeat?: number;
  playSound: (sound: keyof typeof SOUND_KEYS) => void;
}) => {
  if (currentTile === newTile) return;

  // Play sound only for seat 0 or the current golden spin seat
  if (seat === 0 || goldSpinSoundSeat === seat) {
    createDebouncedSound(playSound)(SOUND_KEYS.BATTLES_CLICK);
  }

  // Final tick always plays for all seats
  if (newTile >= 35) {
    playSound(SOUND_KEYS.BATTLES_CLICK);
  }
};

export {
  generateGoldenItems,
  generateItems,
  type GenerateItemsConfig,
  GOLD_DUMMY_ITEM,
  handleSpinnerSounds,
  handleWinningAnimation,
};
