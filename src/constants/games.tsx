import { t } from "@lingui/core/macro";

import BattlesIcon from "@/icons/battles.svg";
import CasesIcon from "@/icons/cases.svg";
import MinesIcon from "@/icons/mines.svg";
import RouletteIcon from "@/icons/spin.svg";
import type { GameType } from "@/types/games";

const games: GameType[] = [
  { name: "Spin", label: t`Spin`, icon: RouletteIcon, routes: ["/spin"] },
  {
    name: "Case Battles",
    label: t`Case Battles`,
    icon: BattlesIcon,
    routes: ["/battles"],
  },
  { name: "Cases", label: t`Cases`, icon: CasesIcon, routes: ["/cases"] },
  { name: "Mines", label: t`Mines`, icon: MinesIcon, routes: ["/mines"] },
  // { name: "Upgrader", label: t`Upgrader`, icon: UpgraderIcon, routes: ["/upgrader"] },
];

export { games };
