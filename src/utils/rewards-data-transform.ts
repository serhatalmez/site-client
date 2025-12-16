import type { AdventItemInterface } from "@/features/advent/types";
import type {
  Info,
  PrizePoolInfo,
  RankCaseResponse,
  TPrizePoolType,
} from "@/features/battles/types";
import { RAKEBACK_IMAGES } from "@/features/rewards/constants";

const transformRakeCaseForModal = (
  poolInfo: PrizePoolInfo,
  type: TPrizePoolType,
  inspecting: boolean,
) => ({
  id: Number(poolInfo.rakeCase.id),
  name: `${type.charAt(0).toUpperCase() + type.slice(1)} Rakeback`,
  imageUrl: RAKEBACK_IMAGES[type],
  price: poolInfo.rakeCase.price,
  items: poolInfo.rakeCase.items,
  timer: poolInfo.timer,
  poolType: type,
  inspecting,
});

const transformRankCaseForModal = (
  response: RankCaseResponse,
  rankCase: Info,
  rankToUse: string,
  inspecting: boolean,
) => ({
  id: response.caseInfo.id,
  name: response.caseInfo.name,
  imageUrl: response.caseInfo.imageUrl,
  price: response.caseInfo.price,
  items: response.items,
  timer: response.timer,
  rank: rankToUse,
  keys: rankCase.keysAmount || 0,
  initialTimer: rankCase.timer,
  inspecting,
});

const transformDepositCaseForModal = (
  depositCase: Info,
  inspecting: boolean,
) => ({
  id: depositCase.id,
  name: depositCase.name,
  imageUrl: depositCase.imageUrl,
  price: 0.2,
  items: depositCase.skins || depositCase.items || [],
  keys: depositCase.keysAmount || 0,
  isDepositCase: true,
  inspecting,
});

const transformAdventCaseForModal = (
  items: AdventItemInterface[],
  day: number,
) => ({
  id: day,
  name: `Day  ${day}`,
  imageUrl: `https://cdn.csgold.bet/assets/v2/advent-2025/days/day_${day}.webp`,
  price: 0.2,
  items: items,
  keys: 1,
  isDepositCase: true, // TODO: change to a type: RANK,RAKE,ADVENT
  inspecting: true,
});

export {
  transformAdventCaseForModal,
  transformDepositCaseForModal,
  transformRakeCaseForModal,
  transformRankCaseForModal,
};
