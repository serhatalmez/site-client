interface IBetResponse {
  ticket: {
    serverSeed: string;
    clientSeed: string;
    value: number;
  };
  bet: {
    id: number;
  };
}

export type { IBetResponse };
