type LevelTier =
  | "Iron"
  | "Bronze"
  | "Silver"
  | "Gold"
  | "Platinum"
  | "Sapphire"
  | "Emerald"
  | "Ruby"
  | "Amethyst"
  | "Obsidian"
  | "Ether"
  | "Atlas";

interface LevelInfo {
  level: number;
  tier: LevelTier;
  name: string;
  xp: number;
  keysAmount: number;
}

export type { LevelInfo, LevelTier };

