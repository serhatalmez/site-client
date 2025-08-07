// src/features/battles/constants.ts
import { SortAscIcon, SortDescIcon } from "lucide-react";

import BattleGroup from "@/icons/battle_group.svg";
import BattleTeam from "@/icons/battle_normal.svg";
import CasesIcon from "@/icons/cases.svg";
import Clover from "@/icons/clover.svg";
import HighRiskIcon from "@/icons/high_risk.svg";
import LowRiskIcon from "@/icons/low_risk.svg";
import MediumRiskIcon from "@/icons/medium_risk.svg";
import Warning from "@/icons/warning.svg";

import type {
  BattleGamemodeFormType,
  SortOption,
  SortOptionConfig,
} from "./types";

// Define message IDs as constants
export const CASE_TAGS = {
  LOW_RISK: {
    labelId: "battles.case_tags.low_risk",
    labelDefault: "Low Risk",
    icon: LowRiskIcon,
    selectClassName: "focus:bg-[#25392E] !text-green-1",
    colors: {
      background: "#25392E",
      text: "#58F67B",
    },
  },
  MEDIUM_RISK: {
    labelId: "battles.case_tags.medium_risk",
    labelDefault: "Medium Risk",
    icon: MediumRiskIcon,
    selectClassName: "focus:bg-[#463124] !text-[#FF9640]",
    colors: {
      background: "#463124",
      text: "#FF9640",
    },
  },
  HIGH_RISK: {
    labelId: "battles.case_tags.high_risk",
    labelDefault: "High Risk",
    icon: HighRiskIcon,
    selectClassName: "focus:bg-[#46242B] !text-red-2",
    colors: {
      background: "#46242B",
      text: "#FF4D4D",
    },
  },
};

export const TAG_OPTIONS = {
  ALL_TAGS: {
    labelId: "battles.case_tags.any_risk",
    labelDefault: "Any Risk",
    value: "",
    selectClassName: "",
  },
  ...CASE_TAGS,
};

export const BATTLES_QUERY_KEYS = {
  GET_CASES: "GET_CASES",
  GET_ACTIVE_BATTLES: "GET_ACTIVE_BATTLES",
  GET_BATTLE_WITH_ID: "GET_BATTLE_WITH_ID",
  GET_BATTLE_HISTORY: "GET_BATTLE_HISTORY",
};

export enum EBattlePlayerMode {
  "ONE_V_ONE" = "ONE_V_ONE",
  "ONE_V_ONE_V_ONE" = "ONE_V_ONE_V_ONE",
  "ONE_V_ONE_V_ONE_V_ONE" = "ONE_V_ONE_V_ONE_V_ONE",
  "TWO_V_TWO" = "TWO_V_TWO",
  "THREE_V_THREE" = "THREE_V_THREE",
}

export enum BattleStates {
  PREPARING = "PREPARING",
  PLAYING = "PLAYING",
  FINISHED = "FINISHED",
  CANCELED = "CANCELED",
  COUNTDOWN = "COUNTDOWN",
}

export enum EBattleMode {
  NORMAL = "NORMAL",
  GROUP = "GROUP",
  TERMINAL = "TERMINAL",
  JACKPOT = "JACKPOT",
  TICKET = "TICKET",
  TEAM = "TEAM",
  CRAZY = "CRAZY",
}

export const BattleSlots = {
  [EBattlePlayerMode.ONE_V_ONE]: 2,
  [EBattlePlayerMode.ONE_V_ONE_V_ONE]: 3,
  [EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: 4,
  [EBattlePlayerMode.TWO_V_TWO]: 4,
  [EBattlePlayerMode.THREE_V_THREE]: 6,
};

export const BattlePlayerModeTexts = {
  [EBattlePlayerMode.ONE_V_ONE]: "2 Way",
  [EBattlePlayerMode.ONE_V_ONE_V_ONE]: "3 Way",
  [EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: "4 Way",
  [EBattlePlayerMode.TWO_V_TWO]: "2v2",
  [EBattlePlayerMode.THREE_V_THREE]: "3v3",
};

export const BattleModeTexts = {
  [EBattleMode.NORMAL]: {
    text: "Normal",
    labelId: "battles.mode.normal",
    labelDefault: "Normal",
  },
  [EBattleMode.GROUP]: {
    text: "Group",
    labelId: "battles.mode.group",
    labelDefault: "Group",
  },
  [EBattleMode.TERMINAL]: {
    text: "Terminal",
    labelId: "battles.mode.terminal",
    labelDefault: "Terminal",
  },
  [EBattleMode.JACKPOT]: {
    text: "Jackpot",
    labelId: "battles.mode.jackpot",
    labelDefault: "Jackpot",
  },
  [EBattleMode.TEAM]: {
    text: "Team",
    labelId: "battles.mode.team",
    labelDefault: "Team",
  },
};

export const BattleModeColors = {
  [EBattleMode.NORMAL]: "text-[#FFC91A]",
  [EBattleMode.GROUP]: "text-[#58F67B]",
  [EBattleMode.TERMINAL]: "text-[#FF7676]",
  [EBattleMode.JACKPOT]: "text-[#58F67B]",
  [EBattleMode.TEAM]: "text-[#FF4D4D]",
  CURSED: "text-[#9C7BFF]",
};

export const BattleModeIcons = {
  [EBattleMode.NORMAL]: CasesIcon,
  [EBattleMode.GROUP]: BattleGroup,
  [EBattleMode.TERMINAL]: Warning,
  [EBattleMode.JACKPOT]: Clover,
  [EBattleMode.TEAM]: BattleTeam,
};

export const BattleTeamColors: {
  [key: number]: string;
} = {
  0: "border-green-2",
  1: "border-yellow-2",
  2: "border-purple-1",
  3: "border-red-2",
};

export const BattleTieShadows: {
  [key: number]: string;
} = {
  0: "shadow-[0px_5px_0px_#488B1F]",
  1: "shadow-[0px_5px_0px_#A85E22]",
  2: "shadow-[0px_5px_0px_#614AA9]",
  3: "shadow-[0px_5px_0px_#A94A4B]",
};

export const SORT_OPTIONS: Record<SortOption, SortOptionConfig> = {
  LATEST: {
    nameId: "battles.sort.latest",
    nameDefault: "Latest",
    sortFunction: (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    icon: SortDescIcon,
  },
  OLDEST: {
    nameId: "battles.sort.oldest",
    nameDefault: "Oldest",
    sortFunction: (a, b) =>
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    icon: SortAscIcon,
  },
  PRICE_DESC: {
    nameId: "battles.sort.price.desc",
    nameDefault: "Price: High to Low",
    sortFunction: (a, b) => b.joinCost - a.joinCost,
    icon: SortDescIcon,
  },
  PRICE_ASC: {
    nameId: "battles.sort.price.asc",
    nameDefault: "Price: Low to High",
    sortFunction: (a, b) => a.joinCost - b.joinCost,
    icon: SortDescIcon,
  },
};

export enum BattleGamemodeForm {
  "Normal" = "Normal",
  "Group" = "Group",
  "Team" = "Team",
}

export const BATTLE_GAMEMODES: BattleGamemodeFormType[] = [
  {
    type: BattleGamemodeForm.Normal,
    titleId: "battles.gamemode.normal.title",
    titleDefault: "Normal",
    icon: CasesIcon,
    gamemode: EBattleMode.NORMAL,
    descriptionId: "battles.gamemode.normal.description",
    descriptionDefault:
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
    type: BattleGamemodeForm.Group,
    titleId: "battles.gamemode.group.title",
    titleDefault: "Group",
    icon: BattleGroup,
    gamemode: EBattleMode.GROUP,
    descriptionId: "battles.gamemode.group.description",
    descriptionDefault:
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
    type: BattleGamemodeForm.Team,
    titleId: "battles.gamemode.team.title",
    titleDefault: "Team",
    icon: BattleTeam,
    gamemode: EBattleMode.TEAM,
    descriptionId: "battles.gamemode.team.description",
    descriptionDefault:
      "Battle with a friend against other teams. Open cases and win skins.",
    data: [
      {
        label: "2v2",
        value: EBattlePlayerMode.TWO_V_TWO,
      },
      {
        label: "3v3",
        value: EBattlePlayerMode.THREE_V_THREE,
      },
    ],
  },
];

export const GRADE_TO_COLORS = {
  WHITE: {
    background: "#191B23",
    stroke: "#242733",
    oddContainerBackground: "#282C35",
    oddContainerText: "#B0C4D8",
  },
  LIGHT_GRAY: {
    background: "#191B23",
    stroke: "#242733",
    oddContainerBackground: "#282C35",
    oddContainerText: "#B0C4D8",
  },
  GRAY: {
    background: "#161923",
    stroke: "#1E222F",
    oddContainerBackground: "#1B2939",
    oddContainerText: "#4BBCFE",
  },
  BLUE: {
    background: "#161826",
    stroke: "#202337",
    oddContainerBackground: "#1B203C",
    oddContainerText: "#4B69FE",
  },
  RESTRICTED: {
    background: "#191626",
    stroke: "#242037",
    oddContainerBackground: "#241B3C",
    oddContainerText: "#8845FF",
  },
  PURPLE: {
    background: "#1B1523",
    stroke: "#251D30",
    oddContainerBackground: "#2A1833",
    oddContainerText: "#B12FC1",
  },
  RED: {
    background: "#1E171D",
    stroke: "#2B212A",
    oddContainerBackground: "#331C22",
    oddContainerText: "#EB4C4B",
  },
  ORANGE: {
    background: "#1C1C1A",
    stroke: "#282825",
    oddContainerBackground: "#2D2A18",
    oddContainerText: "#CAAC05",
  },
  GOLD: {
    background: "#1E1C1C",
    stroke: "#282525",
    oddContainerBackground: "#332B1F",
    oddContainerText: "#F1AE35",
  },
  unknown: {
    background: "#15171E",
    stroke: "#242733",
    oddContainerBackground: "#282C35",
    oddContainerText: "#15171E",
  },
  LIGHT_BLUE: {
    background: "#161826",
    stroke: "#202337",
    oddContainerBackground: "#1B203C",
    oddContainerText: "#4B69FE",
  },
  PINK: {
    background: "#1B1523",
    stroke: "#251D30",
    oddContainerBackground: "#2A1833",
    oddContainerText: "#B12FC1",
  },
};
