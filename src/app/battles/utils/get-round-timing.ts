import type {
  CaseSkinInterface,
  CaseWithSkinsInterface,
} from "@/features/battles/types";
import type { CaseTimingsInterface } from "@/features/site/types";

import isGoldenRound from "./is-golden-round";

const getRoundTiming = (
  isGoldenSpin: boolean,
  isFastSpin: boolean,
  drops: CaseSkinInterface[][],
  totalRounds: number,
  caseTimings: CaseTimingsInterface,
  allCases: CaseWithSkinsInterface[],
): { duration: number }[] => {
  const timings = [];

  for (let round = 0; round < totalRounds; round++) {
    const isGold = isGoldenRound(drops[round], allCases[round]);
    const timing = calculateTiming(
      isGoldenSpin,
      isGold,
      isFastSpin,
      caseTimings,
    );
    timings.push(timing);
  }

  return timings;
};

function calculateTiming(
  isGoldenSpin: boolean,
  isGold: boolean,
  isFastSpin: boolean,
  caseTimings: CaseTimingsInterface,
): { duration: number; tieDuration: number } {
  const {
    FAST_SPIN,
    FAST_DELAY,
    NORMAL_SPIN,
    NORMAL_DELAY,
    GOLDEN_ANIMATION,
    POST_GAME_SPIN,
    POST_GAME_DELAY,
  } = caseTimings;

  let duration = 0;
  let delay = 0;

  if (isFastSpin && !(isGoldenSpin && isGold)) {
    duration = FAST_SPIN || 2000;
    delay = FAST_DELAY || 1500;
  } else {
    duration = NORMAL_SPIN || 8500;
    delay = NORMAL_DELAY || 2000;
  }

  let extraDelay = 0;
  if (isGoldenSpin && isGold) {
    extraDelay = GOLDEN_ANIMATION + (NORMAL_SPIN + NORMAL_DELAY) || 0;
  }

  return {
    duration: duration + delay + extraDelay,
    tieDuration: POST_GAME_SPIN + POST_GAME_DELAY,
  };
}

export default getRoundTiming;
