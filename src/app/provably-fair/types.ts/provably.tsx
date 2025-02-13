import type { ICaseSkin } from "@/features/battles/types";

interface IProvablyFair {
  id: string;
  serverSeed: string;
  publicSeed: string;
  eosBlockId: string;
  createdAt: string;
  total: number;
  nonce?: number;
  result?: string | Partial<ICaseSkin> | IBattleResult;
  playerMode?: string;
  cases?: ProvFairCase[];
  caseOpened?: string;
  isHashed?: boolean;
  clientSeed?: string;
}

interface IBattleResult {
  amountPerPlayer: number;
  winningTeamUsers: string[];
}
interface GameHistory {
  rounds: IProvablyFair[];
  total: number;
}
interface ProvFairCase {
  id: string;
  amount: number;
}

export type { GameHistory, IBattleResult, IProvablyFair, ProvFairCase };
