import BattlesIcon from "@/icons/battles.svg";
import CasesIcon from "@/icons/cases.svg";
import MinesIcon from "@/icons/mines.svg";
import RouletteIcon from "@/icons/spin.svg";
import UpgraderIcon from "@/icons/upgrader.svg";

interface NavbarItem {
  title: string;
  url?: string;
  icon?: React.FC<React.SVGProps<SVGSVGElement>>;
  isGambling?: boolean;
  onClick?: () => void;
  needAuth?: boolean;
}

const Game_Items: NavbarItem[] = [
  {
    title: "Spin",
    url: "/spin",
    icon: RouletteIcon,
    isGambling: true,
  },
  {
    title: "Cases",
    url: "/cases",
    icon: CasesIcon,
  },
  {
    title: "Battles",
    url: "/battles",
    icon: BattlesIcon,
  },
  {
    title: "Mines",
    url: "/mines",
    icon: MinesIcon,
    isGambling: true,
  },
  {
    title: "Upgrader",
    url: "/upgrader",
    icon: UpgraderIcon,
    isGambling: true,
  },
];

export { Game_Items };
export type { NavbarItem };
