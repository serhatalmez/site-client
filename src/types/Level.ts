type LevelTier =
  | "Bronze"
  | "Silver"
  | "Gold"
  | "Crystal"
  | "Obsidian"
  | "Ultimate";

interface LevelInfo {
  Level: number;
  Tier: LevelTier;
  XP: number;
}

export type { LevelInfo };
