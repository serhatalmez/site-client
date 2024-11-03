interface IUpgrader {
  amount: number;
  rollType: IRollType;
  id: number;
  clientSeed: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  gameId: number;
  rolled: number;
  result: boolean;
  serverSeed: string;
  targetItems: string[];
  targetPrice: number;
  targetOdds: number;
}

type IRollType = "UNDER" | "OVER";

interface IUpgraderRoundResponse {
  amount: number;
  targetOdds: number;
  targetPrice: number;
  targetItems: string[];
  result: boolean;
  avatar: string;
}

export type { IRollType, IUpgrader, IUpgraderRoundResponse };
