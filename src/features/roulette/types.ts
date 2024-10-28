import {
  ERouletteColors,
  IRouletteBet,
} from "@/contexts/RouletteContext/types";

interface IRouletteRoundResponse {
  timestamp: number;
  serverTime: number;
  roundId: number;
  isFinished: boolean;
  last10Rolls: number[];
  publicSeed: string;
  serverSeed: string;
  wobble: number;
  counts: Record<ERouletteColors, number>;
  bets: Record<ERouletteColors, Record<string, IRouletteBet>>;
}

interface IRoundPreparation {
  startingAt: number;
  serverTime: number;
  roundId: number;
}

interface IRoundHashedInfo {
  roundId: number;
  serverSeed: string;
  publicSeed: string;
}

interface IBet {
  success: boolean;
  data: {
    id: number;
  };
}

export type {
  IRouletteRoundResponse,
  IRoundPreparation,
  IRoundHashedInfo,
  IBet,
};
