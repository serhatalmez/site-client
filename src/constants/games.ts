import BattlesIcon from "@/icons/battles.svg";
import CasesIcon from "@/icons/cases.svg";
import RouletteIcon from "@/icons/spin.svg";
import MinesIcon from "@/icons/mines.svg";
import type { IGame } from "@/types/games";

const games: IGame[] = [
  { name: "Spin", icon: RouletteIcon, routes: ["/spin"] },
  // { name: "Plinko", icon: PlinkoIcon, routes: ["/plinko"] },
  { name: "Case Battles", icon: BattlesIcon, routes: ["/battles"] },
  { name: "Cases", icon: CasesIcon, routes: ["/cases"] },
  { name: "Mines", icon: MinesIcon, routes: ["/mines"] },
];

export { games };
