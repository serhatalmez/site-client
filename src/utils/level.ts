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
  return level > 0 ? levels[level - 1].Tier : null;
};

const getNextRank = (experience: number) => {
  const level = getLevelFromXP(experience);
  return level < levels.length ? levels[level].Tier : null;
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
