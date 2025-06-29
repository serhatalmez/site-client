interface IRain {
  updatedPrize: number;
  updatedTimer: string;
  entries: string[];
}

interface IRainStore {
  rain: IRain;
  setRain: (rain: IRain) => void;
}

export type { IRain, IRainStore };
