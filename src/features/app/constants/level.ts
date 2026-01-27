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
  Reward: number;
}

interface IXPBreakdownItem {
  rank: string;
  obtainLevel: number;
  levels: {
    isEmpty: boolean;
    keys: number;
    xp: number;
  }[];
}

const levelData: LevelInfo[] = [
  { Level: 1, Tier: "Iron", XP: 0, Reward: 0 },
  { Level: 2, Tier: "Iron", XP: 100, Reward: 1 },
  { Level: 3, Tier: "Iron", XP: 250, Reward: 1 },
  { Level: 4, Tier: "Iron", XP: 500, Reward: 1 },
  { Level: 5, Tier: "Iron", XP: 800, Reward: 1 },
  { Level: 6, Tier: "Iron", XP: 1200, Reward: 2 },
  { Level: 7, Tier: "Iron", XP: 1900, Reward: 2 },
  { Level: 8, Tier: "Iron", XP: 3000, Reward: 2 },
  { Level: 9, Tier: "Iron", XP: 4500, Reward: 3 },
  { Level: 10, Tier: "Iron", XP: 6200, Reward: 3 },
  { Level: 11, Tier: "Bronze", XP: 8300, Reward: 3 },
  { Level: 12, Tier: "Bronze", XP: 10800, Reward: 7 },
  { Level: 13, Tier: "Bronze", XP: 13800, Reward: 7 },
  { Level: 14, Tier: "Bronze", XP: 17300, Reward: 7 },
  { Level: 15, Tier: "Bronze", XP: 21300, Reward: 12 },
  { Level: 16, Tier: "Bronze", XP: 25800, Reward: 12 },
  { Level: 17, Tier: "Bronze", XP: 30900, Reward: 12 },
  { Level: 18, Tier: "Bronze", XP: 36600, Reward: 15 },
  { Level: 19, Tier: "Bronze", XP: 42900, Reward: 20 },
  { Level: 20, Tier: "Bronze", XP: 50000, Reward: 20 },
  { Level: 21, Tier: "Silver", XP: 58000, Reward: 1 },
  { Level: 22, Tier: "Silver", XP: 67000, Reward: 1 },
  { Level: 23, Tier: "Silver", XP: 77000, Reward: 2 },
  { Level: 24, Tier: "Silver", XP: 87500, Reward: 2 },
  { Level: 25, Tier: "Silver", XP: 99000, Reward: 2 },
  { Level: 26, Tier: "Silver", XP: 111500, Reward: 2 },
  { Level: 27, Tier: "Silver", XP: 125000, Reward: 2 },
  { Level: 28, Tier: "Silver", XP: 139500, Reward: 2 },
  { Level: 29, Tier: "Silver", XP: 156000, Reward: 2 },
  { Level: 30, Tier: "Silver", XP: 175000, Reward: 3 },
  { Level: 31, Tier: "Platinum", XP: 197000, Reward: 3 },
  { Level: 32, Tier: "Platinum", XP: 223000, Reward: 3 },
  { Level: 33, Tier: "Platinum", XP: 255000, Reward: 3 },
  { Level: 34, Tier: "Platinum", XP: 293000, Reward: 10 },
  { Level: 35, Tier: "Platinum", XP: 339000, Reward: 10 },
  { Level: 36, Tier: "Platinum", XP: 394000, Reward: 10 },
  { Level: 37, Tier: "Platinum", XP: 460000, Reward: 10 },
  { Level: 38, Tier: "Platinum", XP: 537000, Reward: 10 },
  { Level: 39, Tier: "Platinum", XP: 629000, Reward: 15 },
  { Level: 40, Tier: "Platinum", XP: 740000, Reward: 10 },
  { Level: 41, Tier: "Sapphire", XP: 878000, Reward: 1 },
  { Level: 42, Tier: "Sapphire", XP: 1036000, Reward: 2 },
  { Level: 43, Tier: "Sapphire", XP: 1214000, Reward: 2 },
  { Level: 44, Tier: "Sapphire", XP: 1413000, Reward: 2 },
  { Level: 45, Tier: "Sapphire", XP: 1634000, Reward: 2 },
  { Level: 46, Tier: "Sapphire", XP: 1879000, Reward: 2 },
  { Level: 47, Tier: "Sapphire", XP: 2149000, Reward: 2 },
  { Level: 48, Tier: "Sapphire", XP: 2445000, Reward: 3 },
  { Level: 49, Tier: "Sapphire", XP: 2770000, Reward: 3 },
  { Level: 50, Tier: "Sapphire", XP: 3127000, Reward: 3 },
  { Level: 51, Tier: "Sapphire", XP: 3513000, Reward: 3 },
  { Level: 52, Tier: "Sapphire", XP: 3934000, Reward: 3 },
  { Level: 53, Tier: "Sapphire", XP: 4389000, Reward: 3 },
  { Level: 54, Tier: "Sapphire", XP: 4882000, Reward: 5 },
  { Level: 55, Tier: "Sapphire", XP: 5412000, Reward: 5 },
  { Level: 56, Tier: "Sapphire", XP: 5983000, Reward: 5 },
  { Level: 57, Tier: "Sapphire", XP: 6596000, Reward: 5 },
  { Level: 58, Tier: "Sapphire", XP: 7253000, Reward: 5 },
  { Level: 59, Tier: "Sapphire", XP: 7956000, Reward: 10 },
  { Level: 60, Tier: "Sapphire", XP: 8700000, Reward: 5 },
  { Level: 61, Tier: "Emerald", XP: 9500000, Reward: 2 },
  { Level: 62, Tier: "Emerald", XP: 10350000, Reward: 3 },
  { Level: 63, Tier: "Emerald", XP: 11260000, Reward: 3 },
  { Level: 64, Tier: "Emerald", XP: 12220000, Reward: 3 },
  { Level: 65, Tier: "Emerald", XP: 13240000, Reward: 3 },
  { Level: 66, Tier: "Emerald", XP: 14320000, Reward: 3 },
  { Level: 67, Tier: "Emerald", XP: 15460000, Reward: 3 },
  { Level: 68, Tier: "Emerald", XP: 16660000, Reward: 3 },
  { Level: 69, Tier: "Emerald", XP: 17930000, Reward: 5 },
  { Level: 70, Tier: "Emerald", XP: 19270000, Reward: 5 },
  { Level: 71, Tier: "Ruby", XP: 20670000, Reward: 5 },
  { Level: 72, Tier: "Ruby", XP: 22150000, Reward: 5 },
  { Level: 73, Tier: "Ruby", XP: 23700000, Reward: 5 },
  { Level: 74, Tier: "Ruby", XP: 25340000, Reward: 5 },
  { Level: 75, Tier: "Ruby", XP: 27050000, Reward: 5 },
  { Level: 76, Tier: "Ruby", XP: 28840000, Reward: 10 },
  { Level: 77, Tier: "Ruby", XP: 30720000, Reward: 10 },
  { Level: 78, Tier: "Ruby", XP: 32680000, Reward: 8 },
  { Level: 79, Tier: "Ruby", XP: 34730000, Reward: 5 },
  { Level: 80, Tier: "Ruby", XP: 37000000, Reward: 10 },
  { Level: 81, Tier: "Amethyst", XP: 40000000, Reward: 1 },
  { Level: 82, Tier: "Amethyst", XP: 43000000, Reward: 2 },
  { Level: 83, Tier: "Amethyst", XP: 47000000, Reward: 2 },
  { Level: 84, Tier: "Amethyst", XP: 51000000, Reward: 2 },
  { Level: 85, Tier: "Amethyst", XP: 56000000, Reward: 2 },
  { Level: 86, Tier: "Amethyst", XP: 61000000, Reward: 3 },
  { Level: 87, Tier: "Amethyst", XP: 67000000, Reward: 3 },
  { Level: 88, Tier: "Amethyst", XP: 73000000, Reward: 3 },
  { Level: 89, Tier: "Amethyst", XP: 80000000, Reward: 8 },
  { Level: 90, Tier: "Amethyst", XP: 87000000, Reward: 5 },
  { Level: 91, Tier: "Obsidian", XP: 96000000, Reward: 5 },
  { Level: 92, Tier: "Obsidian", XP: 106000000, Reward: 8 },
  { Level: 93, Tier: "Obsidian", XP: 118000000, Reward: 8 },
  { Level: 94, Tier: "Obsidian", XP: 133000000, Reward: 8 },
  { Level: 95, Tier: "Obsidian", XP: 150000000, Reward: 8 },
  { Level: 96, Tier: "Obsidian", XP: 170000000, Reward: 10 },
  { Level: 97, Tier: "Obsidian", XP: 195000000, Reward: 10 },
  { Level: 98, Tier: "Obsidian", XP: 225000000, Reward: 15 },
  { Level: 99, Tier: "Obsidian", XP: 260000000, Reward: 15 },
  { Level: 100, Tier: "Obsidian", XP: 300000000, Reward: 20 },
];

export { levelData };
export type { IXPBreakdownItem, LevelInfo, LevelTier };

