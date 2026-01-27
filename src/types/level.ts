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
  | "Obsidian";

interface LevelInfo {
  Level: number;
  Tier: LevelTier;
  XP: number;
}

export type { LevelInfo };

