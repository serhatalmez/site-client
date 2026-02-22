import { levelData } from "@/features/app/constants/level";

const XpToLevel = (xp: number): number => {
  // Sort levels by XP in ascending order
  const sortedLevelData = [...levelData].sort((a, b) => a.xp - b.xp);

  // Find the level where the XP falls between current and next level's XP requirement
  for (let i = 0; i < sortedLevelData.length - 1; i++) {
    const currentLevelXP = sortedLevelData[i].xp;
    const nextLevelXP = sortedLevelData[i + 1].xp;

    if (xp >= currentLevelXP && xp < nextLevelXP) {
      return sortedLevelData[i].level;
    }
  }

  // If XP is greater than or equal to the last level's XP, return the last level
  if (xp >= sortedLevelData[sortedLevelData.length - 1].xp) {
    return sortedLevelData[sortedLevelData.length - 1].level;
  }

  // If XP is less than first level's XP requirement, return level 1
  return 1;
};

export { XpToLevel };

