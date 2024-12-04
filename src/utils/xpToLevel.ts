import { levelData } from "@/components/Modals/XPBreakdown/level";

const XpToLevel = (xp: number): number => {
  // Sort levels by XP in ascending order
  const sortedLevelData = [...levelData].sort((a, b) => a.XP - b.XP);

  // Find the level where the XP falls between current and next level's XP requirement
  for (let i = 0; i < sortedLevelData.length - 1; i++) {
    const currentLevelXP = sortedLevelData[i].XP;
    const nextLevelXP = sortedLevelData[i + 1].XP;

    if (xp >= currentLevelXP && xp < nextLevelXP) {
      return sortedLevelData[i].Level;
    }
  }

  // If XP is greater than or equal to the last level's XP, return the last level
  if (xp >= sortedLevelData[sortedLevelData.length - 1].XP) {
    return sortedLevelData[sortedLevelData.length - 1].Level;
  }

  // If XP is less than first level's XP requirement, return level 1
  return 1;
};

export { XpToLevel };
