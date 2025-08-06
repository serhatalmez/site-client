import { Trans } from "@lingui/react/macro";
import { SortAscIcon, SortDescIcon } from "lucide-react";

import BattleGroup from "@/icons/battle_group.svg";
import BattleTeam from "@/icons/battle_normal.svg";
import CasesIcon from "@/icons/cases.svg";
import Clover from "@/icons/clover.svg";
import HighRiskIcon from "@/icons/high_risk.svg";
import LowRiskIcon from "@/icons/low_risk.svg";
import MediumRiskIcon from "@/icons/medium_risk.svg";
import Warning from "@/icons/warning.svg";

import type { SortOption, SortOptionConfig } from "./types";

export const CASE_TAGS = {
  LOW_RISK: {
    label: <Trans id="battles.case_tags.low_risk">Low Risk</Trans>,
    icon: LowRiskIcon,
    selectClassName: "focus:bg-[#25392E] !text-green-1",

    colors: {
      background: "#25392E",
      text: "#58F67B",
    },
  },
  MEDIUM_RISK: {
    label: <Trans id="battles.case_tags.medium_risk">Medium Risk</Trans>,
    icon: MediumRiskIcon,
    selectClassName: "focus:bg-[#463124] !text-[#FF9640]",
    colors: {
      background: "#463124",
      text: "#FF9640",
    },
  },
  HIGH_RISK: {
    label: <Trans id="battles.case_tags.high_risk">High Risk</Trans>,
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
    label: <Trans id="battles.case_tags.any_risk">Any Risk</Trans>,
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

enum EBattlePlayerMode {
  "ONE_V_ONE" = "ONE_V_ONE",
  "ONE_V_ONE_V_ONE" = "ONE_V_ONE_V_ONE",
  "ONE_V_ONE_V_ONE_V_ONE" = "ONE_V_ONE_V_ONE_V_ONE",
  "TWO_V_TWO" = "TWO_V_TWO",
  "THREE_V_THREE" = "THREE_V_THREE",
}

enum BattleStates {
  PREPARING = "PREPARING",
  PLAYING = "PLAYING",
  FINISHED = "FINISHED",
  CANCELED = "CANCELED",
  COUNTDOWN = "COUNTDOWN",
}

enum EBattleMode {
  NORMAL = "NORMAL",
  GROUP = "GROUP",
  TERMINAL = "TERMINAL",
  JACKPOT = "JACKPOT",
  TICKET = "TICKET",
  TEAM = "TEAM",
  CRAZY = "CRAZY",
}

const BattleSlots = {
  [EBattlePlayerMode.ONE_V_ONE]: 2,
  [EBattlePlayerMode.ONE_V_ONE_V_ONE]: 3,
  [EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: 4,
  [EBattlePlayerMode.TWO_V_TWO]: 4,
  [EBattlePlayerMode.THREE_V_THREE]: 6,
};

const BattlePlayerModeTexts = {
  [EBattlePlayerMode.ONE_V_ONE]: "2 Way",
  [EBattlePlayerMode.ONE_V_ONE_V_ONE]: "3 Way",
  [EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: "4 Way",
  [EBattlePlayerMode.TWO_V_TWO]: "2v2",
  [EBattlePlayerMode.THREE_V_THREE]: "3v3",
};

const BattleModeTexts = {
  [EBattleMode.NORMAL]: {
    text: "Normal",
    label: <Trans id="battles.mode.normal">Normal</Trans>,
  },
  [EBattleMode.GROUP]: {
    text: "Group",
    label: <Trans id="battles.mode.group">Group</Trans>,
  },
  [EBattleMode.TERMINAL]: {
    text: "Terminal",
    label: <Trans id="battles.mode.terminal">Terminal</Trans>,
  },
  [EBattleMode.JACKPOT]: {
    text: "Jackpot",
    label: <Trans id="battles.mode.jackpot">Jackpot</Trans>,
  },
  [EBattleMode.TEAM]: {
    text: "Team",
    label: <Trans id="battles.mode.team">Team</Trans>,
  },
};

const BattleModeColors = {
  [EBattleMode.NORMAL]: "text-[#FFC91A]",
  [EBattleMode.GROUP]: "text-[#58F67B]",
  [EBattleMode.TERMINAL]: "text-[#FF7676]",
  [EBattleMode.JACKPOT]: "text-[#58F67B]",
  [EBattleMode.TEAM]: "text-[#FF4D4D]",
  CURSED: "text-[#9C7BFF]",
};

const BattleModeIcons = {
  [EBattleMode.NORMAL]: CasesIcon,
  [EBattleMode.GROUP]: BattleGroup,
  [EBattleMode.TERMINAL]: Warning,
  [EBattleMode.JACKPOT]: Clover,
  [EBattleMode.TEAM]: BattleTeam,
};

const BattleTeamColors: {
  [key: number]: string;
} = {
  0: "border-green-2",
  1: "border-yellow-2",
  2: "border-purple-1",
  3: "border-red-2",
};

const BattleTieShadows: {
  [key: number]: string;
} = {
  0: "shadow-[0px_5px_0px_#488B1F]",
  1: "shadow-[0px_5px_0px_#A85E22]",
  2: "shadow-[0px_5px_0px_#614AA9]",
  3: "shadow-[0px_5px_0px_#A94A4B]",
};

const SORT_OPTIONS: Record<SortOption, SortOptionConfig> = {
  LATEST: {
    name: <Trans id="battles.sort.latest">Latest</Trans>,
    sortFunction: (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    icon: SortDescIcon,
  },
  OLDEST: {
    name: <Trans id="battles.sort.oldest">Oldest</Trans>,
    sortFunction: (a, b) =>
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    icon: SortAscIcon,
  },
  PRICE_DESC: {
    name: <Trans id="battles.sort.price.desc">Price: High to Low</Trans>,
    sortFunction: (a, b) => b.joinCost - a.joinCost,
    icon: SortDescIcon,
  },
  PRICE_ASC: {
    name: <Trans id="battles.sort.price.asc">Price: Low to High</Trans>,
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
    type: BattleGamemodeForm.Normal,
    label: <Trans id="battles.gamemode.normal.title">Normal</Trans>,
    icon: CasesIcon,
    gamemode: EBattleMode.NORMAL,
    description: (
      <Trans id="battles.gamemode.normal.description">
        "Classic 1v1 battle mode. Open cases against opponents and win skins."
      </Trans>
    ),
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
    title: <Trans id="battles.gamemode.group.title">Group</Trans>,
    icon: BattleGroup,
    gamemode: EBattleMode.GROUP,
    description: (
      <Trans id="battles.gamemode.group.description">
        "Open cases together with friends. Earn your share of the winnings."
      </Trans>
    ),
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
    title: <Trans id="battles.gamemode.team.title">Team</Trans>,
    icon: BattleTeam,
    gamemode: EBattleMode.TEAM,
    description: (
      <Trans id="battles.gamemode.team.description">
        "Battle with a friend against other teams. Open cases and win skins."
      </Trans>
    ),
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

const GRADE_TO_COLORS = {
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

export {
  BattleGamemodeForm,
  BattleModeColors,
  BattleModeIcons,
  BattleModeTexts,
  BattlePlayerModeTexts,
  BattleSlots,
  BattleStates,
  BattleTeamColors,
  BattleTieShadows,
  EBattleMode,
  EBattlePlayerMode,
  GRADE_TO_COLORS,
  SORT_OPTIONS,
};
