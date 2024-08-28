import RouletteIcon from "@/assets/icons/roulette.svg";
import UpgraderIcon from "@/assets/icons/upgrader.svg";
import CrashIcon from "@/assets/icons/crash.svg";
import BattlesIcon from "@/assets/icons/battles.svg";

import { IGame } from "@/types/games";

const games: IGame[] = [
  { name: "Roulette", icon: RouletteIcon, routes: ["/", "/roulette"] },
  { name: "Upgrader", icon: UpgraderIcon, routes: ["/upgrader"] },
  { name: "Crash", icon: CrashIcon, routes: ["/crash"] },
  { name: "Battles", icon: BattlesIcon, routes: ["/battles"] },
];

export { games };
