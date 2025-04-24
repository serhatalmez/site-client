/* eslint-disable @typescript-eslint/no-explicit-any */
import type { CASE_TAGS } from "@/components/case-tag-selector";
import type { LevelTier } from "@/constants/level";

import type { EBattleMode, EBattlePlayerMode } from "./constants";

interface IBaseItem {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  ticketStart: number;
  ticketEnd: number;
  color: string;
}

interface IBaseCase {
  id: number;
  name: string;
  imageUrl: string;
  price: number;
  tags: (keyof typeof CASE_TAGS)[];
  createdAt: string;
  updatedAt: string;
}

interface ICaseSkin extends IBaseItem {
  odds: number;
  rarity: string;
  skin?: {
    id: number;
    name: string;
    imageUrl: string;
  };
}

interface SoloCase {
  totalWin: number;
  items: Array<IBaseItem & { ticketValue: number }>;
}

interface RakeCase {
  id: string;
  price: number;
  items: IBaseItem[];
}

interface ICase extends IBaseCase {
  skins: ICaseSkin[];
  amount?: number;
  rarity?: string;
}

interface ICreateBattleCase {
  id: number;
  amount: number;
}

interface IBattleUser {
  seat: number;
  id: string;
  displayName: string;
  avatar: string;
  empty?: boolean;
  drops: number[];
  xp: number;
  isBot: boolean;
  role: string;
  team: number;
  currentLevel: {
    Level: number;
    Tier: LevelTier;
  };
  battleId?: string;
}

interface ICaseBattle {
  id: string;
  isPostGame?: boolean;
  createdBy: string;
  gameId: number;
  playerMode: EBattlePlayerMode;
  mode: EBattleMode;
  users: IBattleUser[];
  cases: ICase[];
  state: "PREPARING" | "PLAYING" | "FINISHED";
  joinCost: number;
  createdAt: string;
  updatedAt: string;
  timestampCreatedAt: number;
  isGoldenSpin: boolean;
  isFunded: boolean;
  eosBlockId: number;
  winners: ICaseBattleWinners;
  serverSeed: string;
  publicSeed: string | null;
  isPrivate: boolean;
  isFastSpin: boolean;
  isTie: boolean;
  round?: number;
  tieTeamsIndexes: number[];
  winningTeam: number;
  spin: boolean;
  activeRound?: number;
  duration?: number;
  isCrazy: boolean;
}

interface ICaseBattleWinners {
  amountPerPlayer: number;
  winningTeamUsers: string[];
}

interface RankCaseResponse {
  success: boolean;
  data: {
    caseInfo: IBaseCase & {
      isRankCase: boolean;
      cooldownPeriod: number | null;
    };
    timer: string;
    items: Array<IBaseItem & { odds: number }>;
  };
}

interface BattlesStore {
  selectedCases: ICase[];
  selectedVersus: EBattlePlayerMode;
  previousMode: EBattleMode;
  selectedMode: EBattleMode;
  isPrivate: boolean;
  isGoldenSpin: boolean;
  isFastSpin: boolean;
  isFunded: boolean;
  isCrazy: boolean;
  currentRound: number;
  setCurrentRound: (round: number) => void;
}

export type SortOption = "LATEST" | "OLDEST" | "PRICE_DESC" | "PRICE_ASC";

export interface SortOptionConfig {
  name: string;
  sortFunction: (a: ICaseBattle, b: ICaseBattle) => number;
  icon: React.ElementType;
}

interface OpenCaseResponse {
  drops: { items: ICaseSkin[] }[];
  transactionId: number;
}

export type {
  BattlesStore,
  IBaseCase,
  IBaseItem,
  IBattleUser,
  ICase,
  ICaseBattle,
  ICaseBattleWinners,
  ICaseSkin,
  ICreateBattleCase,
  OpenCaseResponse,
  RakeCase,
  RankCaseResponse,
  SoloCase,
};
