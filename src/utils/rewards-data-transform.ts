import type {
  CaseWithSkinsInterface,
  LevelCase,
  RankCaseResponse,
  DailyInterface,
  DailyCaseRiskType,
} from "@/features/battles/types";
import { DAILY_CASE_IMAGES } from "@/features/rewards/constants";

// Structure for rake case pool info
interface RakeCasePoolInfo {
  rakeCase: {
    id: number | string;
    price: number;
    items: any[];
  };
  timer: string | number;
}

const transformRakeCaseForModal = (
  poolInfo: RakeCasePoolInfo,
  type: string,
  inspecting: boolean,
) => ({
  id: Number(poolInfo.rakeCase.id),
  name: `${type.charAt(0).toUpperCase() + type.slice(1)} Risk Rakeback`,
  imageUrl: DAILY_CASE_IMAGES[type as keyof typeof DAILY_CASE_IMAGES] || "",
  price: poolInfo.rakeCase.price,
  items: poolInfo.rakeCase.items,
  timer: poolInfo.timer,
  poolType: type,
  inspecting,
});

const transformDailyCaseForModal = (
  poolInfo: RakeCasePoolInfo,
  type: string,
  inspecting: boolean,
) => ({
  id: Number(poolInfo.rakeCase.id),
  name: `${type.charAt(0).toUpperCase() + type.slice(1)} Risk Daily`,
  imageUrl: DAILY_CASE_IMAGES[type as keyof typeof DAILY_CASE_IMAGES] || "",
  price: poolInfo.rakeCase.price,
  items: poolInfo.rakeCase.items,
  timer: poolInfo.timer,
  poolType: type,
  inspecting,
});

const transformDailyCaseAPIForModal = (
  response: DailyInterface,
  riskType: DailyCaseRiskType,
  inspecting: boolean,
) => ({
  id: response.case.id,
  name: `${riskType.charAt(0).toUpperCase() + riskType.slice(1)} Risk Daily Case`,
  imageUrl: DAILY_CASE_IMAGES[riskType] || "",
  price: response.case.price,
  items: response.case.items,
  timer: `${Math.floor(response.timer / 60)}:${(response.timer % 60).toString().padStart(2, "0")}`,
  isDaily: true,
  risk: riskType,
  inspecting,
});

const transformRankCaseForModal = (
  response: RankCaseResponse,
  rankCase: LevelCase,
  rankToUse: string,
  inspecting: boolean,
) => ({
  id: response.case.id,
  name: response.case.name,
  imageUrl: response.case.imageUrl,
  price: response.case.price,
  items: response.case.skins,
  timer: response.timer,
  rank: rankToUse,
  keys: rankCase.keysAmount || 0,
  initialTimer: rankCase.timer,
  inspecting,
});

const transformDepositCaseForModal = (
  depositCase: CaseWithSkinsInterface,
  inspecting: boolean,
) => ({
  id: depositCase.id,
  name: depositCase.name,
  imageUrl: depositCase.imageUrl,
  price: 0.2,
  items: depositCase.skins || [],
  // @ts-ignore
  keys: depositCase.keysAmount || 0,
  isDepositCase: true,
  inspecting,
});

export {
  transformDepositCaseForModal,
  transformDailyCaseForModal,
  transformDailyCaseAPIForModal,
  transformRakeCaseForModal,
  transformRankCaseForModal,
};
