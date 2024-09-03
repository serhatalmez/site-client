import RouletteIcon from "@/assets/icons/roulette.svg";
import BlackjackIcon from "@/assets/icons/blackjack.svg";
import CrashIcon from "@/assets/icons/crash.svg";
import CoinflipIcon from "@/assets/icons/coinflip.svg";
import BattlesIcon from "@/assets/icons/battles.svg";




import { IGame } from "@/types/games";

const games: ({ routes: string[]; name: string; icon: {} } | { routes: string[]; name: string; icon: {} } | {
  routes: string[];
  name: string;
  icon: {}
} | { routes: string[]; name: string; icon: {} })[] = [
  { name: "Roulette", icon: RouletteIcon, routes: ["/", "/roulette"] },
  { name: "Blackjack", icon: BlackjackIcon, routes: ["/blackjack"] },
  { name: "Crash", icon: CrashIcon, routes: ["/crash"] },
  // { name: "Coinflip", icon: CoinflipIcon, routes: ["/coinflip"] },
  { name: "Battles", icon: BattlesIcon, routes: ["/battles"] },
];

export { games };
