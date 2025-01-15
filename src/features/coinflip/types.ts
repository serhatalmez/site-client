import type {
  ECoinflipMode,
  ECoinflipSide,
  ECoinflipState,
} from "@/features/coinflip/constants";
import type { LevelInfo } from "@/types/level";

interface Player {
  id: string;
  side: ECoinflipSide;
  isBot: boolean;
}

interface Winner {
  id: string;
  amount: number;
}

interface ICoinflip {
  serverSeed: string;
  users: {
    id: string;
    displayName: string;
    avatar: string;
    xp: number;
    side: ECoinflipSide;
    level: LevelInfo;
  }[];
  id: string;
  isPrivate: boolean;
  mode: ECoinflipMode;
  createdAt: Date;
  updatedAt: Date;
  gameId: number;
  result: ECoinflipSide | null;
  publicSeed: string | null;
  state: ECoinflipState;
  timestampCreatedAt: number | null;
  createdBy: string;
  joinCost: number;
  eosBlockId: number | null;
  players: Player[];
  winner: Winner | null;
}

interface ICreateCoinflip {
  isPrivate: boolean;
  mode: ECoinflipMode;
  amount: number;
  gamesAmount: number;
  side: ECoinflipSide;
}

interface IJoinCoinflip {
  id: string;
  side: ECoinflipSide;
}

export type { ICoinflip, ICreateCoinflip, IJoinCoinflip, Player, Winner };
