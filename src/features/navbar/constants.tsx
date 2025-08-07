import { Trans } from "@lingui/react/macro";
import type { ReactNode } from "react";

import BattlesIcon from "@/icons/battles.svg";
import CasesIcon from "@/icons/cases.svg";
import MinesIcon from "@/icons/mines.svg";
import RouletteIcon from "@/icons/spin.svg";

interface NavbarItem {
  title: string | ReactNode;
  url?: string;
  icon?: React.FC<React.SVGProps<SVGSVGElement>>;
  isGambling?: boolean;
  onClick?: () => void;
  needAuth?: boolean;
}

const Game_Items: NavbarItem[] = [
  {
    title: <Trans id="navbar.spin">Spin</Trans>,
    url: "/spin",
    icon: RouletteIcon,
    isGambling: true,
  },
  {
    title: <Trans id="navbar.cases">Cases</Trans>,
    url: "/cases",
    icon: CasesIcon,
  },
  {
    title: <Trans id="navbar.battles">Battles</Trans>,
    url: "/battles",
    icon: BattlesIcon,
  },
  {
    title: <Trans id="navbar.mines">Mines</Trans>,
    url: "/mines",
    icon: MinesIcon,
    isGambling: true,
  },
];

export { Game_Items };
export type { NavbarItem };
