import RouletteIcon from "@/assets/icons/roulette.svg";
import BlackjackIcon from "@/assets/icons/blackjack.svg";
import CrashIcon from "@/assets/icons/crash.svg";
import CoinflipIcon from "@/assets/icons/coinflip.svg";

import { IGame } from "@/types/games";

const games: IGame[] = [
  { name: "Roulette", icon: RouletteIcon, routes: ["/", "/roulette"] },
  { name: "Upgrader", icon: BlackjackIcon, routes: ["/upgrader"] },
  { name: "Crash", icon: CrashIcon, routes: ["/crash"] },
  { name: "Plinko", icon: CoinflipIcon, routes: ["/plinko"] },
];

export { games };
