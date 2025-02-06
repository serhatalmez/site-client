import { Icons } from "@/constants/icons";

import type { SortOption, SortOptionConfig } from "./types";

export const BATTLES_QUERY_KEYS = {
  GET_CASES: "GET_CASES",
  GET_ACTIVE_BATTLES: "GET_ACTIVE_BATTLES",
  GET_BATTLE_WITH_ID: "GET_BATTLE_WITH_ID",
};

enum EBattlePlayerMode {
  "ONE_V_ONE" = "ONE_V_ONE",
  "ONE_V_ONE_V_ONE" = "ONE_V_ONE_V_ONE",
  "ONE_V_ONE_V_ONE_V_ONE" = "ONE_V_ONE_V_ONE_V_ONE",
  "TWO_V_TWO" = "TWO_V_TWO",
}

enum EBattleMode {
  "NORMAL" = "NORMAL",
  "CURSED" = "CURSED",
  "GROUP" = "GROUP",
  "TERMINAL" = "TERMINAL",
}

const BattlePlayerIsOnTop: Record<
  EBattlePlayerMode,
  Record<number, boolean>
> = {
  [EBattlePlayerMode.ONE_V_ONE]: {
    0: true,
    1: true,
  },
  [EBattlePlayerMode.TWO_V_TWO]: {
    0: true,
    1: false,
    2: true,
    3: false,
  },
  [EBattlePlayerMode.ONE_V_ONE_V_ONE]: {
    0: true,
    1: true,
    2: false,
  },
  [EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: {
    0: true,
    1: false,
    2: true,
    3: false,
  },
};

const BattlePlayerIsOnRight: Record<
  EBattlePlayerMode,
  Record<number, boolean>
> = {
  [EBattlePlayerMode.ONE_V_ONE]: {
    0: false,
    1: true,
  },
  [EBattlePlayerMode.TWO_V_TWO]: {
    0: false,
    1: false,
    2: true,
    3: true,
  },
  [EBattlePlayerMode.ONE_V_ONE_V_ONE]: {
    0: false,
    1: true,
    2: false,
  },
  [EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: {
    0: false,
    1: false,
    2: true,
    3: true,
  },
};

const BattleSlots = {
  [EBattlePlayerMode.ONE_V_ONE]: 2,
  [EBattlePlayerMode.ONE_V_ONE_V_ONE]: 3,
  [EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: 4,
  [EBattlePlayerMode.TWO_V_TWO]: 4,
};

const BattlePlayerModeTexts = {
  [EBattlePlayerMode.ONE_V_ONE]: "2 Way",
  [EBattlePlayerMode.ONE_V_ONE_V_ONE]: "3 Way",
  [EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: "4 Way",
  [EBattlePlayerMode.TWO_V_TWO]: "2v2",
};

const BattleModeTexts = {
  [EBattleMode.NORMAL]: "Normal",
  [EBattleMode.CURSED]: "Cursed",
  [EBattleMode.GROUP]: "Group",
  [EBattleMode.TERMINAL]: "Terminal",
};

const BattleModeIcons = {
  [EBattleMode.NORMAL]: Icons.BattleNormal,
  [EBattleMode.CURSED]: Icons.BattleCursed,
  [EBattleMode.GROUP]: Icons.BattleGroup,
  [EBattleMode.TERMINAL]: Icons.BattleGroup,
};

const SORT_OPTIONS: Record<SortOption, SortOptionConfig> = {
  LATEST: {
    name: "Latest",
    sortFunction: (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  },
  OLDEST: {
    name: "Oldest",
    sortFunction: (a, b) =>
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
  },
  PRICE_DESC: {
    name: "Price Desc",
    sortFunction: (a, b) => b.joinCost - a.joinCost,
  },
  PRICE_ASC: {
    name: "Price Asc",
    sortFunction: (a, b) => a.joinCost - b.joinCost,
  },
};

export {
  BattleModeIcons,
  BattleModeTexts,
  BattlePlayerIsOnRight,
  BattlePlayerIsOnTop,
  BattlePlayerModeTexts,
  BattleSlots,
  EBattleMode,
  EBattlePlayerMode,
  SORT_OPTIONS,
};
