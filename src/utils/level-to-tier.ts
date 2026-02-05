import type { LevelTier } from "@/features/app/constants/level";
import { levelData } from "@/features/app/constants/level";

const LevelToTier = (level: number): LevelTier => {
  // Find the level data entry that matches the given level
  const levelInfo = levelData.find((item) => item.Level === level);

  // If found, return the corresponding tier; otherwise, return a default tier
  return levelInfo ? levelInfo.Tier : ("Gladiator" as LevelTier);
};

export { LevelToTier };
