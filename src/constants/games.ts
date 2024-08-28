import RouletteIcon from "@/assets/icons/roulette.svg";
import CrashIcon from "@/assets/icons/crash.svg";
import UpgraderIcon from "@/assets/icons/upgrader.svg";
import BattlesIcon from "@/assets/icons/battles.svg";

import { IGame } from "@/types/games";

const games: IGame[] = [
  { name: "Roulette", icon: RouletteIcon, routes: ["/", "/roulette"] },
  { name: "Battles", icon: BattlesIcon, routes: ["/battles"] },
  { name: "Crash", icon: CrashIcon, routes: ["/crash"] },
  { name: "Upgrader", icon: UpgraderIcon, routes: ["/upgrader"] },
];

export { games };
