import BattlesIcon from "@/icons/battles.svg";
import CasesIcon from "@/icons/cases.svg";
import PlinkoIcon from "@/icons/plinko.svg";
import RouletteIcon from "@/icons/spin.svg";
import type { IGame } from "@/types/games";

const games: IGame[] = [
  { name: "Roulette", icon: RouletteIcon, routes: ["/", "/roulette"] },
  { name: "Plinko", icon: PlinkoIcon, routes: ["/plinko"] },
  { name: "Case Battles", icon: BattlesIcon, routes: ["/battles"] },
  { name: "Cases", icon: CasesIcon, routes: ["/cases"] },
];

export { games };
