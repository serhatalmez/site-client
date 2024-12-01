interface FetchAdventResponse {
  createdAt: string;
  id: string;
  prize: number;
  prizeType: string;
  userId: string;
}

interface IAdventContextType {
  redeemAdventPrize: () => Promise<void>;
  fetchAdvent: () => Promise<FetchAdventResponse[]>;
}

export type { IAdventContextType };
