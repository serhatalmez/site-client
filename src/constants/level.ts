const levels = [
  {
    Tier: "Gladiator 1",
    XP: 1,
    reward: 2,
  },
  {
    Tier: "Gladiator 2",
    XP: 100,
    reward: 1,
  },
  {
    Tier: "Gladiator 3",
    XP: 250,
    reward: 2,
  },
  {
    Tier: "Gladiator 4",
    XP: 500,
    reward: 2,
  },
  {
    Tier: "Gladiator 5",
    XP: 800,
    reward: 2,
  },
  {
    Tier: "Gladiator 6",
    XP: 1200,
    reward: 2,
  },
  {
    Tier: "Gladiator 7",
    XP: 1900,
    reward: 2,
  },
  {
    Tier: "Gladiator 8",
    XP: 3000,
    reward: 2,
  },
  {
    Tier: "Gladiator 9",
    XP: 4500,
    reward: 3,
  },
  {
    Tier: "Gladiator 10",
    XP: 6200,
    reward: 3,
  },
  {
    Tier: "Gladiator 11",
    XP: 8300,
    reward: 3,
  },
  {
    Tier: "Gladiator 12",
    XP: 10800,
    reward: 3,
  },
  {
    Tier: "Gladiator 13",
    XP: 13800,
    reward: 3,
  },
  {
    Tier: "Gladiator 14",
    XP: 17300,
    reward: 3,
  },
  {
    Tier: "Gladiator 15",
    XP: 21300,
    reward: 5,
  },
  {
    Tier: "Gladiator 16",
    XP: 25800,
    reward: 5,
  },
  {
    Tier: "Gladiator 17",
    XP: 30900,
    reward: 5,
  },
  {
    Tier: "Gladiator 18",
    XP: 36600,
    reward: 5,
  },
  {
    Tier: "Gladiator 19",
    XP: 42900,
    reward: 10,
  },
  {
    Tier: "Gladiator 20",
    XP: 50000,
    reward: 10,
  },
  {
    Tier: "Archer 1",
    XP: 58000,
    reward: 1,
  },
  {
    Tier: "Archer 2",
    XP: 67000,
    reward: 1,
  },
  {
    Tier: "Archer 3",
    XP: 77000,
    reward: 2,
  },
  {
    Tier: "Archer 4",
    XP: 87500,
    reward: 2,
  },
  {
    Tier: "Archer 5",
    XP: 99000,
    reward: 2,
  },
  {
    Tier: "Archer 6",
    XP: 111500,
    reward: 2,
  },
  {
    Tier: "Archer 7",
    XP: 125000,
    reward: 2,
  },
  {
    Tier: "Archer 8",
    XP: 139500,
    reward: 2,
  },
  {
    Tier: "Archer 9",
    XP: 156000,
    reward: 2,
  },
  {
    Tier: "Archer 10",
    XP: 175000,
    reward: 3,
  },
  {
    Tier: "Archer 11",
    XP: 197000,
    reward: 3,
  },
  {
    Tier: "Archer 12",
    XP: 223000,
    reward: 3,
  },
  {
    Tier: "Archer 13",
    XP: 255000,
    reward: 3,
  },
  {
    Tier: "Archer 14",
    XP: 293000,
    reward: 3,
  },
  {
    Tier: "Archer 15",
    XP: 339000,
    reward: 3,
  },
  {
    Tier: "Archer 16",
    XP: 394000,
    reward: 3,
  },
  {
    Tier: "Archer 17",
    XP: 460000,
    reward: 5,
  },
  {
    Tier: "Archer 18",
    XP: 537000,
    reward: 5,
  },
  {
    Tier: "Archer 19",
    XP: 629000,
    reward: 5,
  },
  {
    Tier: "Archer 20",
    XP: 740000,
    reward: 10,
  },
  {
    Tier: "Centurion 1",
    XP: 878000,
    reward: 1,
  },
  {
    Tier: "Centurion 2",
    XP: 1036000,
    reward: 2,
  },
  {
    Tier: "Centurion 3",
    XP: 1214000,
    reward: 2,
  },
  {
    Tier: "Centurion 4",
    XP: 1413000,
    reward: 2,
  },
  {
    Tier: "Centurion 5",
    XP: 1634000,
    reward: 2,
  },
  {
    Tier: "Centurion 6",
    XP: 1879000,
    reward: 2,
  },
  {
    Tier: "Centurion 7",
    XP: 2149000,
    reward: 2,
  },
  {
    Tier: "Centurion 8",
    XP: 2445000,
    reward: 3,
  },
  {
    Tier: "Centurion 9",
    XP: 2770000,
    reward: 3,
  },
  {
    Tier: "Centurion 10",
    XP: 3127000,
    reward: 3,
  },
  {
    Tier: "Centurion 11",
    XP: 3513000,
    reward: 3,
  },
  {
    Tier: "Centurion 12",
    XP: 3934000,
    reward: 3,
  },
  {
    Tier: "Centurion 13",
    XP: 4389000,
    reward: 3,
  },
  {
    Tier: "Centurion 14",
    XP: 4882000,
    reward: 3,
  },
  {
    Tier: "Centurion 15",
    XP: 5412000,
    reward: 5,
  },
  {
    Tier: "Centurion 16",
    XP: 5983000,
    reward: 5,
  },
  {
    Tier: "Centurion 17",
    XP: 6596000,
    reward: 5,
  },
  {
    Tier: "Centurion 18",
    XP: 7253000,
    reward: 5,
  },
  {
    Tier: "Centurion 19",
    XP: 7956000,
    reward: 10,
  },
  {
    Tier: "Centurion 20",
    XP: 8700000,
    reward: 15,
  },
  {
    Tier: "Amethyst 1",
    XP: 9500000,
    reward: 3,
  },
  {
    Tier: "Amethyst 2",
    XP: 10350000,
    reward: 3,
  },
  {
    Tier: "Amethyst 3",
    XP: 11260000,
    reward: 3,
  },
  {
    Tier: "Amethyst 4",
    XP: 12220000,
    reward: 3,
  },
  {
    Tier: "Amethyst 5",
    XP: 13240000,
    reward: 3,
  },
  {
    Tier: "Amethyst 6",
    XP: 14320000,
    reward: 3,
  },
  {
    Tier: "Amethyst 7",
    XP: 15460000,
    reward: 3,
  },
  {
    Tier: "Amethyst 8",
    XP: 16660000,
    reward: 3,
  },
  {
    Tier: "Amethyst 9",
    XP: 17930000,
    reward: 5,
  },
  {
    Tier: "Amethyst 10",
    XP: 19270000,
    reward: 5,
  },
  {
    Tier: "Amethyst 11",
    XP: 20670000,
    reward: 5,
  },
  {
    Tier: "Amethyst 12",
    XP: 22150000,
    reward: 5,
  },
  {
    Tier: "Amethyst 13",
    XP: 23700000,
    reward: 5,
  },
  {
    Tier: "Amethyst 14",
    XP: 25340000,
    reward: 5,
  },
  {
    Tier: "Amethyst 15",
    XP: 27050000,
    reward: 5,
  },
  {
    Tier: "Amethyst 16",
    XP: 28840000,
    reward: 5,
  },
  {
    Tier: "Amethyst 17",
    XP: 30720000,
    reward: 5,
  },
  {
    Tier: "Amethyst 18",
    XP: 32680000,
    reward: 5,
  },
  {
    Tier: "Amethyst 19",
    XP: 34730000,
    reward: 5,
  },
  {
    Tier: "Amethyst 20",
    XP: 37000000,
    reward: 15,
  },
  {
    Tier: "Obsidian 1",
    XP: 40000000,
    reward: 30,
  },
  {
    Tier: "Obsidian 2",
    XP: 43000000,
    reward: 2,
  },
  {
    Tier: "Obsidian 3",
    XP: 47000000,
    reward: 2,
  },
  {
    Tier: "Obsidian 4",
    XP: 51000000,
    reward: 2,
  },
  {
    Tier: "Obsidian 5",
    XP: 56000000,
    reward: 2,
  },
  {
    Tier: "Obsidian 6",
    XP: 61000000,
    reward: 2,
  },
  {
    Tier: "Obsidian 7",
    XP: 67000000,
    reward: 2,
  },
  {
    Tier: "Obsidian 8",
    XP: 73000000,
    reward: 3,
  },
  {
    Tier: "Obsidian 9",
    XP: 80000000,
    reward: 3,
  },
  {
    Tier: "Obsidian 10",
    XP: 87000000,
    reward: 3,
  },
  {
    Tier: "Obsidian 11",
    XP: 96000000,
    reward: 3,
  },
  {
    Tier: "Obsidian 12",
    XP: 106000000,
    reward: 3,
  },
  {
    Tier: "Obsidian 13",
    XP: 118000000,
    reward: 3,
  },
  {
    Tier: "Obsidian 14",
    XP: 133000000,
    reward: 3,
  },
  {
    Tier: "Obsidian 15",
    XP: 150000000,
    reward: 3,
  },
  {
    Tier: "Obsidian 16",
    XP: 170000000,
    reward: 8,
  },
  {
    Tier: "Obsidian 17",
    XP: 195000000,
    reward: 8,
  },
  {
    Tier: "Obsidian 18",
    XP: 225000000,
    reward: 8,
  },
  {
    Tier: "Obsidian 19",
    XP: 260000000,
    reward: 10,
  },
  {
    Tier: "Emperor",
    XP: 300000000,
    reward: 30,
  },
];

export { levels };
