interface FetchAdventResponse {
  createdAt: string;
  id: string;
  prize: number;
  prizeType: string;
  userId: string;
  prizeAmount?: number;
}

interface IAdventContextType {
  redeemAdventPrize: () => Promise<FetchAdventResponse>;
  fetchAdvent: () => Promise<FetchAdventResponse[]>;
}

export type { IAdventContextType, FetchAdventResponse };
