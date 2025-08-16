import { msg } from "@lingui/core/macro";

import BattlesIcon from "@/icons/battles.svg";
import CasesIcon from "@/icons/cases.svg";
import MinesIcon from "@/icons/mines.svg";
import RouletteIcon from "@/icons/spin.svg";
import UpgraderIcon from "@/icons/upgrader.svg";
import type { GameType } from "@/types/games";

const games: GameType[] = [
  {
    name: msg`Spin`,
    labelDefault: "Spin",
    icon: RouletteIcon,
    routes: ["/spin"],
  },
  {
    name: msg`Case Battles`,
    labelDefault: "Case Battles",
    icon: BattlesIcon,
    routes: ["/battles"],
  },
  {
    name: msg`Cases`,
    labelDefault: "Cases",
    icon: CasesIcon,
    routes: ["/cases"],
  },
  {
    name: msg`Upgrader`,
    labelDefault: "Upgrader",
    icon: UpgraderIcon,
    routes: ["/upgrader"],
  },
  {
    name: msg`Mines`,
    labelDefault: "Mines",
    icon: MinesIcon,
    routes: ["/mines"],
  },
  // {
  //   name: "Upgrader",
  //   labelId: "games.upgrader",
  //   labelDefault: "Upgrader",
  //   icon: UpgraderIcon,
  //   routes: ["/upgrader"],
  // },
];

export { games };
