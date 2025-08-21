import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import BattlesIcon from "@/icons/battles.svg";
import CasesIcon from "@/icons/cases.svg";
import MinesIcon from "@/icons/mines.svg";
import RouletteIcon from "@/icons/spin.svg";
import UpgraderIcon from "@/icons/upgrader.svg";

interface NavbarItem {
  title: MessageDescriptor;
  url?: string;
  icon?: React.FC<React.SVGProps<SVGSVGElement>>;
  isGambling?: boolean;
  onClick?: () => void;
  needAuth?: boolean;
}

interface OtherGames {
  title?: string;
  url?: string;
  icon?: React.FC<React.SVGProps<SVGSVGElement>>;
  isGambling?: boolean;
  onClick?: () => void;
  needAuth?: boolean;
}

const Game_Items: NavbarItem[] = [
  {
    title: msg`Spin`,
    url: "/spin",
    icon: RouletteIcon,
    isGambling: true,
  },
  {
    title: msg`Cases`,
    url: "/cases",
    icon: CasesIcon,
  },
  {
    title: msg`Battles`,
    url: "/battles",
    icon: BattlesIcon,
  },
  {
    title: msg`Mines`,
    url: "/mines",
    icon: MinesIcon,
    isGambling: true,
  },
  {
    title: msg`Upgrader`,
    url: "/upgrader",
    icon: UpgraderIcon,
    isGambling: true,
  },
];

export { Game_Items };
export type { NavbarItem, OtherGames };
