import RouletteIcon from "@/assets/icons/roulette.svg";
import PlinkoIcon from "@/assets/icons/plinko.svg";
import CrashIcon from "@/assets/icons/crash.svg";
import BattlesIcon from "@/assets/icons/battles.svg";
import { Icons } from "@/constants/icons";
import { IGame } from "@/types/games";

const games: IGame[] = [
  { name: "Roulette", icon: Icons.RouletteWhite, routes: ["/", "/roulette"] },
  { name: "Plinko", icon: Icons.PlinkoWhite, routes: ["/plinko"] },
  { name: "Crash", icon: Icons.PlinkoWhite, routes: ["/crash"] },
  { name: "Battles", icon: Icons.BattlesWhite, routes: ["/battles"] },
];

export { games };
