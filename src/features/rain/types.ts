interface IRain {
  updatedPrize: number;
  updatedTimer: number;
  serverSeed: string;
  entries: string[];
}

interface IRainStore {
  rain: IRain;
  setRain: (rain: IRain) => void;
}

export type { IRain, IRainStore };
