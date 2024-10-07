interface IRain {
  updatedPrize: number;
  updatedTimer: number;
}

interface IRainContext {
  rain: IRain;
  onJoinRain: () => void;
  onTipRain: (amount: number) => void;
}

export type { IRain, IRainContext };
