import { EBattlePlayerMode } from "./constants";

interface ICaseSkin {
  id: number;
  odds: number;
  ticketStart: number;
  ticketEnd: number;
  imageUrl: string;
  name: string;
  price: number;
  rarity: string; // Add this line
}

interface ICase {
  id: number;
  name: string;
  description: string;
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
}

interface ICaseBattle {
  id: number;
  createdBy: string;
  gameId: number;
  playerMode: EBattlePlayerMode;
  mode: string;
  users: IBattleUser[];
  cases: ICase[];
  state: string;
  currentRound: number;
  joinCost: number;
  createdAt: string;
  updatedAt: string;
  timestampCreatedAt: number;
  goldenSpin: boolean;
  eosBlockId: number;
  winners: ICaseBattleWinners;
}

interface ICaseBattleWinners {
  amountPerPlayer: number;
  winningTeamUsers: string[];
}

export type { ICase, ICaseSkin, ICreateBattleCase, ICaseBattle, IBattleUser, ICaseBattleWinners };
