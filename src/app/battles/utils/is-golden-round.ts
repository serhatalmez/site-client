import type {
  CaseSkinInterface,
  CaseWithSkinsInterface,
} from "@/features/battles/types";

const isGoldenRound = (
  roundDrops: CaseSkinInterface[],
  currentCase: CaseWithSkinsInterface,
): boolean => {
  const isGold = roundDrops.some(
    (item) => item.price >= (currentCase.price || 0) * 3,
  );
  return isGold;
};

export default isGoldenRound;
