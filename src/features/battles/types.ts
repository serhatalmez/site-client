import { ISkin } from "@/features/skin/types";

interface ICaseSkin {
  id: number;
  odds: number;
  ticketStart: number;
  ticketEnd: number;
  skin: ISkin;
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
  skins: ICaseSkin[];
  amount?: number;
}

interface ICreateBattleCase {
  id: number;
  amount: number;
}

interface IBattleTeam {
  id: string;
  displayName: string;
  avatar: string;
  xp: number;
}

interface ICaseBattle {
  id: number;
  createdBy: string;
  gameId: number;
  playerMode: string;
  mode: string;
  teams: IBattleTeam[];
  cases: ICase[];
  state: string;
  currentRound: number;
  joinCost: number;
  createdAt: string;
  updatedAt: string;
}

export type { ICase, ICaseSkin, ICreateBattleCase, ICaseBattle, IBattleTeam };
