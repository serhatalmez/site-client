type LevelTier =
  | "Gladiator"
  | "Archer"
  | "Centurion"
  | "Senator"
  | "Amethyst"
  | "Emperor";

interface LevelInfo {
  Level: number;
  Tier: LevelTier;
  XP: number;
}

export type { LevelInfo };
