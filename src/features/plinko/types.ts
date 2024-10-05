interface IBetResponse {
  ticket: {
    serverSeed: string;
    clientSeed: string;
    multiplier: number;
    path: ("L" | "R")[];
  };
  bet: {
    id: number;
  };
}

interface IRoundResponse {
  amount: number;
  multiplier: number;
  avatar: string;
}

interface IGetRoundResponse {
  gameId: number;
  userId: string;
  serverSeed: string;
}

export type { IBetResponse, IRoundResponse, IGetRoundResponse };
