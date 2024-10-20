interface IBetResponse {
  ticket: {
    serverSeed: string;
    clientSeed: string;
    multiplier: number;
    position: number;
  };
  bet: {
    id: number;
  };
}

interface IClaimPayout {
  gameId: number;
}

interface IRoundResponse {
  amount: number;
  multiplier: number;
  avatar: string;
  userId: string;
  rowCount: number;
  position: number;
  isAnon: boolean;
}

type IUserLastRoundsResponse = { multiplier: number | null }[];

interface IGetRoundResponse {
  gameId: number;
  userId: string;
  serverSeed: string;
}

export type {
  IBetResponse,
  IRoundResponse,
  IGetRoundResponse,
  IUserLastRoundsResponse,
  IClaimPayout,
};
