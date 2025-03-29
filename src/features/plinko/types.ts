interface IBetResponse {
  ticket: {
    multiplier: number;
    position: number;
  };
  bet: {
    id: number;
  };
  transactionId: number;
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
  displayName: string;
}

type IUserLastRoundsResponse = { multiplier: number | null }[];

export type {
  IBetResponse,
  IClaimPayout,
  IRoundResponse,
  IUserLastRoundsResponse,
};
