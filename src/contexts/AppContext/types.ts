import type { LevelInfo } from "@/types/level";

type ClosableTabs = "chat" | "sidebar" | "plinkoHistory";

interface INewBalance {
  balance: number;
  isWin: boolean;
}

interface INewXp {
  xp: number;
  currentLevel: LevelInfo;
  nextLevel: LevelInfo;
  levelProgress: number;
}

export type { ClosableTabs, INewBalance, INewXp };
