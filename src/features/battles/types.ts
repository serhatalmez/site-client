/* eslint-disable @typescript-eslint/no-explicit-any */
import type { LevelInfo } from "@/features/app/constants/level";

import type { EUserRoles } from "../user/types";
import type {
  BattleGamemodeForm,
  BattleStates,
  CASE_TAGS,
  EBattleMode,
  EBattlePlayerMode,
} from "./constants";

interface RakeCaseInterface {
  id: string;
  price: number;
  items: CaseSkinInterface[];
}

interface CreateBattleCaseInterface {
  id: number;
  amount: number;
}

interface BattleUserInterface {
  id: string;
  team: number;
  seat: number;
  drops: number[];
}

interface DetailedBattleUserInterface extends BattleUserInterface {
  username: string;
  avatar: string;
  xp: number;
  role: EUserRoles | "BOT";
  currentLevel: LevelInfo;
  isBot: boolean;

  isEmpty: boolean;
}

interface TieBreakerUserInterface extends DetailedBattleUserInterface {
  repeatCount: number;
  isWinner: boolean;
}

interface CaseSkinInterface {
  id: number;
  name: string;
  price: number;
  odds: number;
  imageUrl: string;
  color: string;
  caseUrl?: string;
  caseName?: string;
  ticketStart: number;
  ticketEnd: number;
  additionalData?: CaseSkinAdditionalData;
}

interface CaseSkinSticker {
  id: number;
  name: string;
  imageUrl: string;
}

interface CaseSkinAdditionalData {
  stickers?: CaseSkinSticker[];
  pattern?: number;
  float?: number;
}

interface CaseInterface {
  id: number;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  price: number;
  imageUrl: string;
  tags: (keyof typeof CASE_TAGS)[];
  isRankCase: boolean;
}

interface CaseWithSkinsInterface extends CaseInterface {
  skins: CaseSkinInterface[];
  amount: number;
  volatility: number;
}

interface BattleWinnersInterface {
  winningTeamUsers: string[];
  amountPerUser: number;
}

interface BattleUserRangeInterface {
  id: string;
  start: number;
  end: number;
}

interface CaseBattleInterface {
  winners: BattleWinnersInterface | null;
  isTie: boolean | null;
  postGameTeamIndexes: number[] | null;
  postGameTicketValue: number | null;
  userRanges: BattleUserRangeInterface[] | null;
  winningTeam: number | null;
  activeRound: number | null;
  serverSeed: string;
  users: DetailedBattleUserInterface[];
  cases: CaseWithSkinsInterface[];
  id: string;
  createdBy: string;
  gameId: number;
  userMode: EBattlePlayerMode;
  battleMode: EBattleMode;
  state: BattleStates;
  joinCost: number;
  eosBlockId: number | null;
  publicSeed: string | null;
  isCrazy: boolean;
  isGoldenSpin: boolean;
  isPrivate: boolean;
  isFunded: boolean;
  isFastSpin: boolean;
  createdAt: string;
  updatedAt: Date;
  percentPaid: number;
  fundedPercentage?: number;
  spin?: boolean;
  percentFunded: number;
}

interface RankCaseResponse {
  caseInfo: CaseInterface;
  timer: string;
  items: CaseSkinInterface[];
}

interface RakeCaseResponse {
  openedRakeCase: {
    totalWin: number;
    skin: CaseSkinInterface;
    rakeCase: RakeCaseInterface;
  };
  period: TPrizePoolPeriod;
  newPrizePoolAmount: number;
}

interface BattlesStore {
  selectedCases: CaseWithSkinsInterface[];
  selectedVersus: EBattlePlayerMode;
  previousMode: EBattleMode;
  selectedMode: EBattleMode;
  isPrivate: boolean;
  isGoldenSpin: boolean;
  isFastSpin: boolean;
  isFunded: boolean;
  isDiscounted: boolean;
  isCrazy: boolean;
  discountPercentage?: number;
  fundedPercentage?: number;
}

export type SortOption = "LATEST" | "OLDEST" | "PRICE_DESC" | "PRICE_ASC";

export interface SortOptionConfig {
  nameDefault: string;
  nameId: string;
  sortFunction: (a: CaseBattleInterface, b: CaseBattleInterface) => number;
  icon: React.ElementType;
}

interface OpenCaseResponse {
  drops: { items: CaseSkinInterface[] }[];
  transactionId: number;
}

type TPrizePoolPeriod = "DAILY" | "WEEKLY" | "MONTHLY";
type TPrizePoolType = "daily" | "weekly" | "monthly";

interface PrizePoolInfo {
  period: TPrizePoolPeriod;
  rakeCase: RakeCaseInterface;
  isDecaying: boolean;
  timer: string;
  redeemable: number;
  amount: number;
  poolType?: TPrizePoolType;
}

interface Info {
  id: number;
  name: string;
  imageUrl?: string;
  keysAmount?: number;
  timer?: Date | number | string;
  items?: CaseSkinInterface[];
  skins?: CaseSkinInterface[];
}

interface RewardsInfoResponse {
  depositCases: Info[];
  rankCases: Info[];
  rakeCases: {
    daily?: PrizePoolInfo;
    weekly?: PrizePoolInfo;
    monthly?: PrizePoolInfo;
  };
}

type RakeCaseData = {
  timer?: string;
  redeemable?: number;
  rakeCase?: { price?: number };
};

type BattleGamemodeFormType = {
  titleId: string;
  titleDefault: string;
  type: BattleGamemodeForm;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  gamemode: EBattleMode;
  descriptionId: string;
  descriptionDefault: string;
  data: {
    label: string;
    value: EBattlePlayerMode;
  }[];
};

export type {
  BattleGamemodeFormType,
  BattlesStore,
  BattleWinnersInterface,
  CaseBattleInterface,
  CaseSkinInterface,
  CaseWithSkinsInterface,
  CreateBattleCaseInterface,
  DetailedBattleUserInterface,
  Info,
  OpenCaseResponse,
  PrizePoolInfo,
  RakeCaseData,
  RakeCaseResponse,
  RankCaseResponse,
  RewardsInfoResponse,
  TieBreakerUserInterface,
  TPrizePoolType,
};
