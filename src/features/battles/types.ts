/* eslint-disable @typescript-eslint/no-explicit-any */
import type { EBattlePlayerMode } from "./constants";

interface ICaseSkin {
  id: number;
  ticketStart: number;
  ticketEnd: number;
  imageUrl: string;
  name: string;
  price: number;
  odds: number;
  rarity: string;
  color?: string;
}

interface SoloCase {
  totalWin: number;
  items: Array<{
    id: number;
    name: string;
    price: number;
    imageUrl: string;
    ticketStart: number;
    ticketEnd: number;
    ticketValue: number;
  }>;
}

interface ICase {
  id: number;
  name: string;
  imageUrl: string;
  price: number;
  type: string;
  createdAt: string;
  updatedAt: string;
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
  drops: ICaseSkin[];
  xp: number;
  isBot: boolean;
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
  goldenSpin: boolean;
  eosBlockId: number;
  winners: ICaseBattleWinners;
  serverSeed: string;
  publicSeed: string | null;
  isPrivate: boolean;
}

interface ICaseBattleWinners {
  amountPerPlayer: number;
  winningTeamUsers: string[];
}

interface RankCaseResponse {
  success: boolean;
  data: {
    caseInfo: {
      id: number;
      name: string;
      imageUrl: string;
      price: number;
      type: string;
      createdAt: string;
      updatedAt: string;
      isRankCase: boolean;
      cooldownPeriod: number | null;
    };
    timer: string; // ISO date string of when the case can be opened
    items: Array<{
      id: number;
      name: string;
      price: number;
      odds: number;
      imageUrl: string;
      ticketStart: number;
      ticketEnd: number;
    }>;
  };
}

export type {
  IBattleUser,
  ICase,
  ICaseBattle,
  ICaseBattleWinners,
  ICaseSkin,
  ICreateBattleCase,
  SoloCase as SoloCase,
  RankCaseResponse,
};
