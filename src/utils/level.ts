import { levels } from "@/constants/level";

const getLevelFromXP = (experience: number) => {
  for (const [index, level] of Object.entries(levels)) {
    if (experience < level.XP) {
      return parseInt(index);
    }
  }

  return levels.length;
};

const getProgressPercentage = (experience: number) => {
  const currentLevel = getLevelFromXP(experience);
  const currentLevelData = levels[currentLevel - 1];

  if (!currentLevelData) return 0;

  if (currentLevel === levels.length) return 100;

  const nextLevel = levels[currentLevel];

  return (
    ((experience - currentLevelData.XP) /
      (nextLevel.XP - currentLevelData.XP)) *
    100
  );
};

const getCurrentRank = (experience: number) => {
  const level = getLevelFromXP(experience);
  if (level > 0) {
    const fullTier = levels[level - 1].Tier;
    return fullTier.split(" ")[0].toLowerCase();
  }
  return null;
};

const getNextRank = (experience: number) => {
  const level = getLevelFromXP(experience);
  if (level < levels.length) {
    const fullTier = levels[level].Tier;
    return fullTier.split(" ")[0].toLowerCase();
  }
  return null;
};
const getNextTierXP = (experience: number): number => {
  const currentLevel = getLevelFromXP(experience);

  if (currentLevel === levels.length) {
    return 0;
  }
  return levels[currentLevel].XP;
};
export {
  getLevelFromXP,
  getProgressPercentage,
  getCurrentRank,
  getNextRank,
  getNextTierXP,
};
