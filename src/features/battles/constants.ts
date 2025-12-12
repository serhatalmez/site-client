// src/features/battles/constants.ts
import { msg } from "@lingui/core/macro";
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
    label: msg`Low Risk`,
    icon: LowRiskIcon,
    selectClassName: "focus:bg-[#25392E] !text-green-1",
    colors: {
      background: "#25392E",
      text: "#58F67B",
    },
  },
  MEDIUM_RISK: {
    label: msg`Medium Risk`,
    icon: MediumRiskIcon,
    selectClassName: "focus:bg-[#463124] !text-[#FF9640]",
    colors: {
      background: "#463124",
      text: "#FF9640",
    },
  },
  HIGH_RISK: {
    label: msg`High Risk`,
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
    label: msg`Any Risk`,
    value: "",
    selectClassName: "",
  },
  ...CASE_TAGS,
};

export const RISK_OPTIONS = {
  ALL: {
    label: msg`Any Risk`,
    selectClassName: "",
    min: 0,
    max: 1,
  },
  LOW: {
    label: msg`Low Risk`,
    selectClassName: "focus:bg-green-4 !text-green-1",

    min: 0,
    max: 0.25,
  },
  MEDIUM: {
    label: msg`Medium Risk`,
    //yelow
    selectClassName: "focus:bg-yellow-4  !text-yellow-1",
    min: 0.26,
    max: 0.5,
  },
  HIGH: {
    label: msg`High Risk`,
    selectClassName: "focus:bg-orange-700 !text-orange-300",
    min: 0.51,
    max: 0.75,
  },
  EXTREME: {
    label: msg`Extreme Risk`,
    selectClassName: "focus:bg-red-4 !text-red-2",
    min: 0.76,
    max: 1,
  },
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
    label: msg`Normal`,
  },
  [EBattleMode.GROUP]: {
    text: "Group",
    label: msg`Group`,
  },
  [EBattleMode.TERMINAL]: {
    text: "Terminal",
    label: msg`Terminal`,
  },
  [EBattleMode.JACKPOT]: {
    text: "Jackpot",
    label: msg`Jackpot`,
  },
  [EBattleMode.TEAM]: {
    text: "Team",
    label: msg`Team`,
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
    icon: CasesIcon as React.FC<React.SVGProps<SVGSVGElement>>,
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
    icon: BattleGroup as React.FC<React.SVGProps<SVGSVGElement>>,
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
    icon: BattleTeam as React.FC<React.SVGProps<SVGSVGElement>>,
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
  LIGHT_GRAY: {
    background: "#191B23",
    stroke: "#242733",
    main: "#B0C4D8",
  },
  GRAY: {
    background: "#B0C4D81A",
    stroke: "#1E222F",
    main: "#FFFFFFAF",
  },
  LIGHT_BLUE: {
    background: "#14232C",
    stroke: "#202337",
    main: "#4B69FE",
  },
  BLUE: {
    background: "#14192C",
    stroke: "#202337",
    main: "#4B69FE",
  },
  PINK: {
    background: "#2C142A",
    stroke: "#251D30",
    main: "#B12FC1",
  },
  RED: {
    background: "#2C1414",
    stroke: "#2B212A",
    main: "#EB4C4B",
  },
  GOLD: {
    background: "#2C2314",
    stroke: "#282525",
    main: "#CAAC05",
  },
  ORANGE: {
    background: "#1C1C1A",
    stroke: "#282825",
    main: "#CAAC05",
  },
  unknown: {
    background:
      "radial-gradient(101.58% 101.58% at 50% 0%, #24293B 0%, #15171E 100%)",
    stroke: "#272D3C",
    main: "#FFFFFFAF",
  },
};
