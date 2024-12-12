import { Icons } from "@/constants/icons";
import type { IGame } from "@/types/games";

const games: IGame[] = [
  { name: "Roulette", icon: Icons.Roulette, routes: ["/", "/roulette"] },
  { name: "Plinko", icon: Icons.Plinko, routes: ["/plinko"] },
  { name: "CASE_BATTLES", icon: Icons.Battles, routes: ["/battles"] },
  { name: "Cases", icon: Icons.Cases, routes: ["/cases"] },
];

export { games };
