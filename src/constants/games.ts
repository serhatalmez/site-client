import { Icons } from "@/constants/icons";
import type { IGame } from "@/types/games";

const games: IGame[] = [
  { name: "Roulette", icon: Icons.RouletteWhite, routes: ["/", "/roulette"] },
  { name: "Plinko", icon: Icons.PlinkoWhite, routes: ["/plinko"] },
  { name: "Battles", icon: Icons.BattlesWhite, routes: ["/battles"] },
];

export { games };
