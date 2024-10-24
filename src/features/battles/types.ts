import { EBattlePlayerMode } from "./constants";

interface ICaseSkin {
  id: number;
  ticketStart: number;
  ticketEnd: number;
  imageUrl: string;
  name: string;
  price: number;
  odds: number;
  rarity: string;
}

interface ICase {
  id: number;
  name: string;
  imageUrl: string;
  price: number;
  type: string;
  createdAt: string;
  updatedAt: string;
  items: ICaseSkin[];
  amount?: number;
  rarity?: string;
}

interface ICreateBattleCase {
  id: number;
  amount: number;
}

interface IBattleUser {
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
}

interface ICaseBattleWinners {
  amountPerPlayer: number;
  winningTeamUsers: string[];
}

export type {
  ICase,
  ICaseSkin,
  ICreateBattleCase,
  ICaseBattle,
  IBattleUser,
  ICaseBattleWinners,
};
