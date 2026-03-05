import { msg } from "@lingui/core/macro";

import BattleGroup from "@/icons/battle_group.svg";
import BattleTeam from "@/icons/battle_normal.svg";
import BattleCursed from "@/icons/battle_cursed.svg";
import CasesIcon from "@/icons/cases.svg";
import Clover from "@/icons/clover.svg";
import Bolt from "@/icons/bolt.svg";
import Dice from "@/icons/dice.svg";
import DiscountIcon from "@/icons/discount.svg";
import PortionIcon from "@/icons/portion.svg";
import TierLocked from "@/icons/tier_locked.svg";
import SortHighPrice from "@/icons/highest_price.svg";
import LowPrice from "@/icons/lowest_price.svg";
import MostPopularIcon from "@/icons/most_popular.svg";
import NewestIcon from "@/icons/newest.svg";
import Warning from "@/icons/warning.svg";

import { StaticSelectOptionsType } from "../app/types/select";
import type { BadgeConfig, BattleGamemodeFormType, VolatilityLevel } from "./types";
import type { CaseBattleInterface } from "./types";

export const VOLATILITY_LEVELS: VolatilityLevel[] = ["L", "M", "H", "E"];

export const VOLATILITY_COLORS: Record<VolatilityLevel, string> = {
  L: "bg-green-1",
  M: "bg-yellow-1",
  H: "bg-yellow-3",
  E: "bg-red-1",
};

export const RISK_OPTIONS = {
  ALL: {
    label: msg`Any Risk`,
    selectedClassName: "",
    additionalData: {
      min: 0,
      max: 1,
    },
    filterFn: (value: number) => true,
  },
  LOW: {
    label: msg`Low Risk`,
    selectedClassName: "focus:bg-green-4 text-green-1!",
    additionalData: {
      min: 0,
      max: 0.25,
    },
    filterFn: (value: number) => value <= 0.25,
  },
  MEDIUM: {
    label: msg`Medium Risk`,
    selectedClassName: "focus:bg-yellow-4  text-yellow-1!",
    additionalData: {
      min: 0.26,
      max: 0.5,
    },
    filterFn: (value: number) => value > 0.25 && value <= 0.5,
  },
  HIGH: {
    label: msg`High Risk`,
    selectedClassName: "focus:bg-orange-700 text-orange-300!",
    additionalData: {
      min: 0.51,
      max: 0.75,
    },
    filterFn: (value: number) => value > 0.5 && value <= 0.75,
  },
  EXTREME: {
    label: msg`Extreme Risk`,
    selectedClassName: "focus:bg-red-4 text-red-2!",
    additionalData: {
      min: 0.76,
      max: 1,
    },
  },
} as const satisfies StaticSelectOptionsType;

export const BATTLE_LIST_SORT_OPTIONS = {
  LATEST: {
    label: msg`Latest`,
    sortFn: (a: number, b: number) => b - a,
  },
  OLDEST: {
    label: msg`Oldest`,
    sortFn: (a: number, b: number) => a - b,
  },
  PRICE_DESC: {
    label: msg`Highest Prize`,
    sortFn: (a: number, b: number) => b - a,
  },
  PRICE_ASC: {
    label: msg`Lowest Prize`,
    sortFn: (a: number, b: number) => a - b,
  },
} as const satisfies StaticSelectOptionsType;

export const CASE_SORT_OPTIONS = {
  PRICE_ASC: {
    label: msg`Lowest Price`,
    icon: LowPrice,
    sortFn: (a: number, b: number) => a - b,
  },
  PRICE_DESC: {
    label: msg`Highest Price`,
    icon: SortHighPrice,
    sortFn: (a: number, b: number) => b - a,
  },
  NEWEST: {
    label: msg`Newest`,
    icon: NewestIcon,
    disabled: true,
    sortFn: (a: number, b: number) => 0,
  },
  MOST_POPULAR: {
    label: msg`Most Popular`,
    icon: MostPopularIcon,
    disabled: true,
    sortFn: (a: number, b: number) => 0,
  },
} as const satisfies StaticSelectOptionsType;

export const PRICE_RANGE_OPTIONS = {
  ALL: {
    label: msg`All`,
    filterFn: (price: number) => true,
  },
  "500+": {
    label: msg`500.00+`,
    filterFn: (price: number) => price >= 500,
  },
  "250-500": {
    label: msg`250.00 - 500.00`,
    filterFn: (price: number) => price >= 250 && price < 500,
  },
  "100-250": {
    label: msg`100.00 - 250.00`,
    filterFn: (price: number) => price >= 100 && price < 250,
  },
  "25-100": {
    label: msg`25.00 - 100.00`,
    filterFn: (price: number) => price >= 25 && price < 100,
  },
  "10-25": {
    label: msg`10 .00 - 25.00`,
    filterFn: (price: number) => price >= 10 && price < 25,
  },
  "5-10": {
    label: msg`5.00 - 10.00`,
    filterFn: (price: number) => price >= 5 && price < 10,
  },
  "0.5-5": {
    label: msg`0.50 - 5.00`,
    filterFn: (price: number) => price >= 0.5 && price < 5,
  },
} as const satisfies StaticSelectOptionsType;

export const BATTLES_QUERY_KEYS = {
  GET_CASES: "GET_CASES",
  GET_ACTIVE_BATTLES: "GET_ACTIVE_BATTLES",
  GET_BATTLE_WITH_ID: "GET_BATTLE_WITH_ID",
  GET_BATTLE_HISTORY: "GET_BATTLE_HISTORY",
  GET_BATTLE_HIGHLIGHTS: "GET_BATTLE_HIGHLIGHTS",
};

export enum BattlePlayerMode {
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

export enum BattleMode {
  NORMAL = "NORMAL",
  GROUP = "GROUP",
  TERMINAL = "TERMINAL",
  JACKPOT = "JACKPOT",
  TICKET = "TICKET",
  TEAM = "TEAM",
  CRAZY = "CRAZY",
}

export const BattleSlots = {
  [BattlePlayerMode.ONE_V_ONE]: 2,
  [BattlePlayerMode.ONE_V_ONE_V_ONE]: 3,
  [BattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: 4,
  [BattlePlayerMode.TWO_V_TWO]: 4,
  [BattlePlayerMode.THREE_V_THREE]: 6,
};

export const BattlePlayerModeTexts = {
  [BattlePlayerMode.ONE_V_ONE]: "2 Way",
  [BattlePlayerMode.ONE_V_ONE_V_ONE]: "3 Way",
  [BattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: "4 Way",
  [BattlePlayerMode.TWO_V_TWO]: "2v2",
  [BattlePlayerMode.THREE_V_THREE]: "3v3",
};

export const BattleModeTexts = {
  [BattleMode.NORMAL]: {
    text: "Normal",
    label: msg`Normal`,
  },
  [BattleMode.GROUP]: {
    text: "Group",
    label: msg`Group`,
  },
  [BattleMode.TERMINAL]: {
    text: "Terminal",
    label: msg`Terminal`,
  },
  [BattleMode.JACKPOT]: {
    text: "Jackpot",
    label: msg`Jackpot`,
  },
  [BattleMode.TEAM]: {
    text: "Team",
    label: msg`Team`,
  },
};

export const BattleModeColors = {
  [BattleMode.NORMAL]: "text-[#FFC91A]",
  [BattleMode.GROUP]: "text-[#58F67B]",
  [BattleMode.TERMINAL]: "text-[#FF4D4D]",
  [BattleMode.JACKPOT]: "text-[#58F67B]",
  [BattleMode.TEAM]: "text-[#FF4D4D]",
  CURSED: "text-[#9C7BFF]",
};

export const BattleModeIcons = {
  [BattleMode.NORMAL]: CasesIcon,
  [BattleMode.GROUP]: BattleGroup,
  [BattleMode.TEAM]: BattleTeam,
};

export const BattleTeamColors: {
  [key: number]: string;
} = {
  0: "border-green-2",
  1: "border-primary",
  2: "border-purple-1",
  3: "border-red-2",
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
    gamemode: BattleMode.NORMAL,
    descriptionId: "battles.gamemode.normal.description",
    descriptionDefault:
      "Classic 1v1 battle mode. Open cases against opponents and win skins.",
    data: [
      {
        label: "1v1",
        value: BattlePlayerMode.ONE_V_ONE,
      },
      {
        label: "1v1v1",
        value: BattlePlayerMode.ONE_V_ONE_V_ONE,
      },
      {
        label: "1v1v1v1",
        value: BattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE,
      },
    ],
  },
  {
    type: BattleGamemodeForm.Group,
    titleId: "battles.gamemode.group.title",
    titleDefault: "Group",
    icon: BattleGroup as React.FC<React.SVGProps<SVGSVGElement>>,
    gamemode: BattleMode.GROUP,
    descriptionId: "battles.gamemode.group.description",
    descriptionDefault:
      "Open cases together with friends. Earn your share of the winnings.",
    data: [
      {
        label: "2 Way",
        value: BattlePlayerMode.ONE_V_ONE,
      },
      {
        label: "3 Way",
        value: BattlePlayerMode.ONE_V_ONE_V_ONE,
      },
      {
        label: "4 Way",
        value: BattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE,
      },
    ],
  },
  {
    type: BattleGamemodeForm.Team,
    titleId: "battles.gamemode.team.title",
    titleDefault: "Team",
    icon: BattleTeam as React.FC<React.SVGProps<SVGSVGElement>>,
    gamemode: BattleMode.TEAM,
    descriptionId: "battles.gamemode.team.description",
    descriptionDefault:
      "Battle with a friend against other teams. Open cases and win skins.",
    data: [
      {
        label: "2v2",
        value: BattlePlayerMode.TWO_V_TWO,
      },
      {
        label: "3v3",
        value: BattlePlayerMode.THREE_V_THREE,
      },
    ],
  },
];

export const BOT_COLORS = [
  "bg-[#DA292C] text-light-1",
  "bg-[#4C7FFF] text-[#183B93]",
  "bg-[#FFFFFF] text-[#4E4E4E]",
  "bg-[#D96BC5] text-[#722D78]",
  "bg-[#03462B] text-[#57C5A6]",
  "bg-[#B2FF53] text-[#334720]",
];

export const GRADE_TO_COLORS = {
  LIGHT_GRAY: {
    background: "#191B23",
    stroke: "#242733",
    main: "#FFFFFF",
  },
  GRAY: {
    background: "#B0C4D81A",
    stroke: "#1E222F",
    main: "#FFFFFF",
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

export const BATTLE_BADGES: BadgeConfig[] = [
  {
    key: "fastSpin",
    condition: (battle) => battle.isFastSpin,
    icon: Bolt,
    variant: "yellow",
    tooltipId: "battle.badge.fastSpin",
    tooltipDefault: "Fast Spin",
  },
  {
    key: "isPrivate",
    condition: (battle) => battle.isPrivate,
    icon: TierLocked,
    variant: "red",
    tooltipId: "battle.badge.private",
    tooltipDefault: "Private Battle",
  },
  {
    key: "isCrazy",
    condition: (battle) => battle.isCrazy,
    icon: BattleCursed,
    variant: "purple",
    tooltipId: "battle.badge.cursed",
    tooltipDefault: "Cursed Mode",
  },
  {
    key: "terminalMode",
    condition: (battle) => battle.battleMode === BattleMode.TERMINAL,
    icon: Warning,
    variant: "yellow",
    tooltipId: "battle.badge.terminal",
    tooltipDefault: "Terminal Mode",
  },
  {
    key: "jackpotMode",
    condition: (battle) => battle.battleMode === BattleMode.JACKPOT,
    icon: Clover,
    variant: "green",
    tooltipId: "battle.badge.jackpot",
    tooltipDefault: "Jackpot Mode",
  },
  {
    key: "isGoldenSpin",
    condition: (battle) => battle.isGoldenSpin,
    icon: Dice,
    variant: "cyan",
    tooltipId: "battle.badge.goldenSpin",
    tooltipDefault: "Diamond Spin",
  },
  {
    key: "isFunded",
    condition: (battle) => battle.isFunded,
    icon: PortionIcon,
    variant: "blue",
    tooltipId: "battle.badge.sponsored",
    tooltipDefault: "Sponsored Mode",
    customContent: (battle) => (
      <>
        Sponsored Mode, some user paid {(battle.percentFunded * 100).toFixed(0)}
        % of the battle cost.
      </>
    ),
  },
  {
    key: "percentPaid",
    condition: (battle) => battle.percentPaid < 1,
    icon: DiscountIcon,
    variant: "blue",
    tooltipId: "battle.badge.discount",
    tooltipDefault: "Discount Mode",
    customContent: (battle) => (
      <>
        Discount Mode, you will receive {(battle.percentPaid * 100).toFixed(0)}%
        of the prize.
      </>
    ),
  },
];
