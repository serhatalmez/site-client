 
import type { LevelInfo } from "@/types/level";

import type { UserRoles } from "../user/types";
import type {
  BattleGamemodeForm,
  BattleMode,
  BattlePlayerMode,
  BattleStates,
} from "./constants";

type VolatilityLevel = "L" | "M" | "H" | "E";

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
  role: UserRoles | "BOT";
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
  roundIndex?: number;
}

interface CaseInterface {
  id: number;
  name: string;
  slug: string;
  createdAt: Date;
  updatedAt: Date;
  price: number;
  imageUrl: string;
  tags: string[];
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
  userMode: BattlePlayerMode;
  battleMode: BattleMode;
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
  case: CaseWithSkinsInterface;
  timer: string;
}

interface RankCaseRedeemResponse {
  totalWin: number;
  items: CaseSkinInterface[];
}

interface RakeCaseResponse {
  openedRakeCase: {
    totalWin: number;
    skin: CaseSkinInterface;
    rakeCase: RakeCaseInterface;
  };
  period: string;
  newPrizePoolAmount: number;
}

interface BattlesStore {
  selectedCases: CaseWithSkinsInterface[];
  selectedVersus: BattlePlayerMode;
  previousMode: BattleMode;
  selectedMode: BattleMode;
  isPrivate: boolean;
  isGoldenSpin: boolean;
  isFastSpin: boolean;
  isFunded: boolean;
  isDiscounted: boolean;
  isCrazy: boolean;
  discountPercentage?: number;
  fundedPercentage?: number;
}

interface OpenCaseResponse {
  drops: { items: CaseSkinInterface[] }[];
  transactionId: number;
}

type DailyCaseRiskType = "low" | "medium" | "high";

interface DailyCaseInterface {
  id: string;
  price: number;
  items: CaseSkinInterface[];
  risk: DailyCaseRiskType;
}

interface DailyCaseOpenResponse {
  totalWin: number;
  skin: CaseSkinInterface;
  dailyCase: DailyCaseInterface;
  dailyCaseOpeningId: number;
}

interface DailyInterface {
  case: DailyCaseInterface;
  timer: number;
}

interface LevelCase {
  case: CaseInterface;
  timer: number;
  keysAmount?: number;
}

interface RewardsInfoResponse {
  dailyCase: {
    amount: number;
    timer: string;
  };
  rakeback: number;
  levelCases: LevelCase[];
  bonusCases: Omit<LevelCase, "timer">[];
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
  gamemode: BattleMode;
  descriptionId: string;
  descriptionDefault: string;
  data: {
    label: string;
    value: BattlePlayerMode;
  }[];
};

interface BadgeConfig {
  key: string;
  condition: (battle: CaseBattleInterface) => boolean;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  variant:
    | "green"
    | "orange"
    | "gray"
    | "cyan"
    | "blue"
    | "red"
    | "purple"
    | "pink"
    | "yellow";
  tooltipId: string;
  tooltipDefault: string;
  customContent?: (battle: CaseBattleInterface) => React.ReactNode;
}


export type {
  BattleGamemodeFormType,
  BattlesStore,
  BattleWinnersInterface,
  CaseBattleInterface,
  CaseSkinInterface,
  CaseWithSkinsInterface,
  CreateBattleCaseInterface,
  DailyCaseInterface,
  DailyInterface,
  DetailedBattleUserInterface,
  LevelCase,
  OpenCaseResponse,
  RakeCaseData,
  RakeCaseResponse,
  RankCaseResponse,
  RewardsInfoResponse,
  TieBreakerUserInterface,
  DailyCaseRiskType,
  DailyCaseOpenResponse,
  RankCaseRedeemResponse,
  VolatilityLevel,
  BadgeConfig 
};
