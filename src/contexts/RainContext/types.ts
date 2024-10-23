interface IRain {
  updatedPrize: number;
  updatedTimer: number;
  serverSeed: string;
  entries: string[];
}

interface IRainContext {
  rain: IRain;
  onJoinRain: () => void;
  onTipRain: (amount: number) => void;
}

export type { IRain, IRainContext };
