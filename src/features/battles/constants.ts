import { SortAscIcon, SortDescIcon } from "lucide-react";

import { Icons } from "@/constants/icons";

import type { SortOption, SortOptionConfig } from "./types";

export const BATTLES_QUERY_KEYS = {
  GET_CASES: "GET_CASES",
  GET_ACTIVE_BATTLES: "GET_ACTIVE_BATTLES",
  GET_BATTLE_WITH_ID: "GET_BATTLE_WITH_ID",
  GET_BATTLE_HISTORY: "GET_BATTLE_HISTORY",
};

enum EBattlePlayerMode {
  "ONE_V_ONE" = "ONE_V_ONE",
  "ONE_V_ONE_V_ONE" = "ONE_V_ONE_V_ONE",
  "ONE_V_ONE_V_ONE_V_ONE" = "ONE_V_ONE_V_ONE_V_ONE",
  "TWO_V_TWO" = "TWO_V_TWO",
}

enum EBattleMode {
  "NORMAL" = "NORMAL",
  "TEAM" = "TEAM",
  "GROUP" = "GROUP",
  "TERMINAL" = "TERMINAL",
  "JACKPOT" = "JACKPOT",
  "TICKET" = "TICKET",
  "CURSED" = "CURSED",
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
  [EBattleMode.GROUP]: "Group",
  [EBattleMode.TERMINAL]: "Terminal",
  [EBattleMode.JACKPOT]: "Jackpot",
  [EBattleMode.TICKET]: "Ticket",
};

const BattleModeColors = {
  [EBattleMode.NORMAL]: "text-[#FFC91A]",
  [EBattleMode.GROUP]: "text-[#58F67B]",
  [EBattleMode.TERMINAL]: "text-[#FF7676]",
  [EBattleMode.JACKPOT]: "text-[#58F67B]",
  [EBattleMode.CURSED]: "text-[#9C7BFF]",
};

const BattleModeIcons = {
  [EBattleMode.NORMAL]: Icons.Cases,
  [EBattleMode.GROUP]: Icons.BattleGroup,
  [EBattleMode.TERMINAL]: Icons.Warning,
  [EBattleMode.JACKPOT]: Icons.clover,
  [EBattleMode.CURSED]: Icons.Sparkle,
};

const BattleTeamColors: {
  [key: number]: string;
} = {
  0: "border-green-2 shadow-[0_5px_0px_#51D600]",
  1: "border-yellow-2 shadow-[0_5px_0px_#E4A50C]",
  2: "border-purple-1 shadow-[0_5px_0px_#9C7BFF]",
  3: "border-red-2 shadow-[0_5px_0px_#B14141]",
};

// const BattleModeColors = {
//   [EBattleMode.NORMAL]: "bg-[#463D20] text-gold-main",
//   [EBattleMode.CURSED]: "bg-[#38325A] text-purple-2",
//   [EBattleMode.GROUP]: "bg-[#25392E] text-green-1",
//   [EBattleMode.TERMINAL]: "bg-yellow-3 text-yellow-1",
// };

const SORT_OPTIONS: Record<SortOption, SortOptionConfig> = {
  LATEST: {
    name: "Latest",
    sortFunction: (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    icon: SortDescIcon,
  },
  OLDEST: {
    name: "Oldest",
    sortFunction: (a, b) =>
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    icon: SortAscIcon,
  },
  PRICE_DESC: {
    name: "Price: High to Low",
    sortFunction: (a, b) => b.joinCost - a.joinCost,
    icon: SortDescIcon,
  },
  PRICE_ASC: {
    name: "Price: Low to High",
    sortFunction: (a, b) => a.joinCost - b.joinCost,
    icon: SortDescIcon,
  },
};

enum BattleGamemodeForm {
  "Normal" = "Normal",
  "Group" = "Group",
  "Team" = "Team",
}

export const BATTLE_GAMEMODES = [
  {
    title: "Normal",
    icon: Icons.Cases,
    gamemode: EBattleMode.NORMAL,
    description:
      "Classic 1v1 battle mode. Open cases against opponents and win skins.",
    data: [
      {
        label: "1v1",
        value: EBattlePlayerMode.ONE_V_ONE,
      },
      {
        label: "1v1v1",
        value: EBattlePlayerMode.ONE_V_ONE_V_ONE,
      },
      {
        label: "1v1v1v1",
        value: EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE,
      },
    ],
  },
  {
    title: "Group",
    icon: Icons.BattleGroup,
    gamemode: EBattleMode.GROUP,
    description:
      "Open cases together with friends. Earn your share of the winnings.",
    data: [
      {
        label: "2 Way",
        value: EBattlePlayerMode.ONE_V_ONE,
      },
      {
        label: "3 Way",
        value: EBattlePlayerMode.ONE_V_ONE_V_ONE,
      },
      {
        label: "4 Way",
        value: EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE,
      },
    ],
  },
  {
    title: "Team",
    icon: Icons.BattleNormal,
    gamemode: EBattleMode.TEAM,
    description:
      "Battle with a friend against other teams. Open cases and win skins.",
    data: [
      {
        label: "2v2",
        value: EBattlePlayerMode.TWO_V_TWO,
      },
    ],
  },
];

export {
  BattleGamemodeForm,
  BattleModeColors,
  BattleModeIcons,
  BattleModeTexts,
  BattlePlayerIsOnRight,
  BattlePlayerIsOnTop,
  BattlePlayerModeTexts,
  BattleSlots,
  BattleTeamColors,
  EBattleMode,
  EBattlePlayerMode,
  SORT_OPTIONS,
};
