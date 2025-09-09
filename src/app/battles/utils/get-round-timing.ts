import type {
  CaseSkinInterface,
  CaseWithSkinsInterface,
} from "@/features/battles/types";
import type { CaseTimingsInterface } from "@/features/site/types";

const isGoldenRound = (
  round: number,
  roundDrops: CaseSkinInterface[],
  currentCase: CaseWithSkinsInterface,
): boolean => {
  const isGold = roundDrops.some(
    (item) => item.price >= (currentCase.price || 0) * 3,
  );
  return isGold;
};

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
    const isGold = isGoldenRound(round, drops[round], allCases[round]);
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
): { duration: number } {
  const {
    FAST_GOLDEN_SPIN,
    FAST_GOLDEN_DELAY,
    GOLDEN_SPIN,
    GOLDEN_DELAY,
    FAST_SPIN,
    FAST_DELAY,
    NORMAL_SPIN,
    NORMAL_DELAY,
    GOLDEN_ANIMATION,
    CENTER_DELAY,
  } = caseTimings;

  let duration = 0;
  let delay = 0;
  let extraDelay = CENTER_DELAY || 0;

  if (isGoldenSpin && isFastSpin) {
    duration = FAST_GOLDEN_SPIN || 6000;
    delay = FAST_GOLDEN_DELAY || 2000;
  } else if (isGoldenSpin) {
    duration = GOLDEN_SPIN || 6000;
    delay = GOLDEN_DELAY || 4000;
  } else if (isFastSpin) {
    duration = FAST_SPIN || 2000;
    delay = FAST_DELAY || 1500;
  } else {
    duration = NORMAL_SPIN || 8500;
    delay = NORMAL_DELAY || 2000;
  }

  if (isGoldenSpin && isGold) {
    extraDelay = GOLDEN_ANIMATION + 2000;
  }

  return { duration: duration + delay + extraDelay };
}

export default getRoundTiming;
