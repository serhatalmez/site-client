import { msg } from "@lingui/core/macro";

import { GameType } from "@/features/site/types";
import BattlesIcon from "@/icons/battles.svg";
import CasesIcon from "@/icons/cases.svg";
import DiceIcon from "@/icons/dice.svg";
import MatchBettingIcon from "@/icons/match-betting.svg";
import MinesIcon from "@/icons/mines.svg";
import RouletteIcon from "@/icons/spin.svg";
import UpgraderIcon from "@/icons/upgrader.svg";

const Games = {
  [GameType.DICE]: {
    name: msg`Dice`,
    labelDefault: "Dice",
    icon: DiceIcon,
    routes: ["/dice"],
  },
  [GameType.ROULETTE]: {
    name: msg`Spin`,
    labelDefault: "Spin",
    icon: RouletteIcon,
    routes: ["/spin"],
  },
  [GameType.CASE_BATTLES]: {
    name: msg`Case Battles`,
    labelDefault: "Case Battles",
    icon: BattlesIcon,
    routes: ["/battles"],
  },
  [GameType.CASES]: {
    name: msg`Cases`,
    labelDefault: "Cases",
    icon: CasesIcon,
    routes: ["/cs2-cases"],
  },
  [GameType.MINES]: {
    name: msg`Mines`,
    labelDefault: "Mines",
    icon: MinesIcon,
    routes: ["/mines"],
  },
  [GameType.UPGRADER]: {
    name: msg`Upgrader`,
    labelDefault: "Upgrader",
    icon: UpgraderIcon,
    routes: ["/upgrader"],
  },
  [GameType.MATCH_BETTING]: {
    name: msg`Sports`,
    labelDefault: "Match Betting",
    icon: MatchBettingIcon,
    routes: ["/match-betting"],
  },
};

export { Games };

