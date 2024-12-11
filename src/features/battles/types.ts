/* eslint-disable @typescript-eslint/no-explicit-any */
import type { LevelTier } from "@/constants/level";

import type { EBattleMode, EBattlePlayerMode } from "./constants";

interface IBaseItem {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  ticketStart: number;
  ticketEnd: number;
  color?: string;
}

interface IBaseCase {
  id: number;
  name: string;
  imageUrl: string;
  price: number;
  type: string;
  createdAt: string;
  updatedAt: string;
}

interface ICaseSkin extends IBaseItem {
  odds: number;
  rarity: string;
}

// color
// :
// "#8F0FFF"
// id
// :
// 84
// odds
// :
// 0.07
// price
// :
// 1.64
// skin
// :
// id
// :
// 11955
// imageUrl
// :
// "https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXQ9QVcJY8gulRcQljHQva9hZ-BARJnLANosLS9FA9v3_z3fTxQ69n4ktXewfWla-2DxD0B68Agj-uXpdn3iQCw-BA4NWmgINCcIwc8aQ3Wq0_-n7nyet_4mg"
// name
// :
// "Sticker | fnx (Holo) | Antwerp 2022"
// [[Prototype]]
// :
// Object
// ticketEnd
// :
// 10000
// ticketStart
// :
// 3000

interface ICaseInspectorSkin {
  id: number;
  skin: {
    id: number;
    imageUrl: string;
    name: string;
  };
  price: number;
  odds: number;
  rarity: string;
  color: string;
  ticketStart: number;
  ticketEnd: number;
}

interface SoloCase {
  totalWin: number;
  items: Array<IBaseItem & { ticketValue: number }>;
}

interface RakeCase {
  id: string;
  price: number;
  items: Omit<IBaseItem, "imageUrl">[];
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
  drops: number[];
  xp: number;
  isBot: boolean;
  role: string;
  team: number;
  currentLevel: {
    Level: number;
    Tier: LevelTier;
  };
}

interface ICaseBattle {
  id: string;
  createdBy: string;
  gameId: number;
  playerMode: EBattlePlayerMode;
  mode: string;
  users: IBattleUser[];
  cases: ICase[];
  state: string;
  joinCost: number;
  createdAt: string;
  updatedAt: string;
  timestampCreatedAt: number;
  isGoldenSpin: boolean;
  eosBlockId: number;
  winners: ICaseBattleWinners;
  serverSeed: string;
  publicSeed: string | null;
  isPrivate: boolean;
  isTie: boolean;
  tieTeamsIndexes: number[];
  winningTeam: number;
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
  selectedMode: EBattleMode;
  isPrivate: boolean;
  isGoldenSpin: boolean;
}

export type SortOption = "LATEST" | "OLDEST" | "PRICE_DESC" | "PRICE_ASC";

export interface SortOptionConfig {
  name: string;
  sortFunction: (a: ICaseBattle, b: ICaseBattle) => number;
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
  RakeCase,
  RankCaseResponse,
  SoloCase,
  ICaseInspectorSkin,
};
