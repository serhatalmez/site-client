import type { EBattlePlayerMode } from "@/features/battles/constants";
import type { CaseSkinInterface } from "@/features/battles/types";

interface ProvablyFair {
  id: string;
  serverSeed: string;
  publicSeed: string;
  eosBlockId: string;
  createdAt: string;
  total: number;
  nonce?: number;
  result?: string | Partial<CaseSkinInterface> | IBattleResult;
  playerMode?: EBattlePlayerMode;
  cases?: ProvFairCase[];
  caseOpened?: string;
  isHashed?: boolean;
  clientSeed?: string;
  gameMode?: string;
  rolled?: number;
  roll?: string;
  multiplier?: number;
}

interface IBattleResult {
  amountPerPlayer: number;
  winningTeamUsers: string[];
}
interface GameHistory {
  rounds: ProvablyFair[];
  total: number;
}
interface ProvFairCase {
  id: string;
  amount: number;
}

interface SeedPair {
  currentSeed: {
    serverSeed: string;
    clientSeed: string;
    nonce: number;
  };
  nextSeed: {
    serverSeed: string;
    clientSeed: string | null;
  };
}

export type {
  GameHistory,
  IBattleResult,
  ProvablyFair,
  ProvFairCase,
  SeedPair,
};
