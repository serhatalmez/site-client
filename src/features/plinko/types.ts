interface IBetResponse {
  ticket: {
    serverSeed: string;
    clientSeed: string;
    multiplier: number;
  };
  bet: {
    id: number;
  };
}

export type { IBetResponse };
