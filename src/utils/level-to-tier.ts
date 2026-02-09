import { levelData } from "@/features/app/constants/level";
import { LevelTier } from "@/types/level";

const LevelToTier = (level: number): LevelTier => {
  // Find the level data entry that matches the given level
  const levelInfo = levelData.find((item) => item.level === level);

  // If found, return the corresponding tier; otherwise, return a default tier
  return levelInfo ? levelInfo.tier : ("Iron" as LevelTier);
};

export { LevelToTier };

