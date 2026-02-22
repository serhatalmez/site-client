import { defineMessage } from "@lingui/core/macro";
import { Crisp } from "crisp-sdk-web";

import Affiliates from "@/icons/affiliates.svg";
import CaseBattles from "@/icons/battles.svg";
import Cases from "@/icons/cases.svg";
import Leaderboard from "@/icons/leaderboard.svg";
import Mines from "@/icons/mines.svg";
import RedeemCode from "@/icons/redeem.svg";
import Rewards from "@/icons/rewards.svg";
import Spin from "@/icons/spin.svg";
import SupportIcon from "@/icons/support.svg";
import Upgrader from "@/icons/upgrader.svg";
import Vault from "@/icons/vault.svg";

import { useAppStore } from "../store";
import type { SidebarMenuItemType } from "../types/sidebar";

const Games: SidebarMenuItemType[] = [
  {
    name: defineMessage({ id: "sidebar.games.spin", message: "Spin" }),
    href: "/spin",
    icon: Spin,
    isGambling: true,
  },
  {
    name: defineMessage({ id: "sidebar.games.cases", message: "Cases" }),
    href: "/cs2-cases",
    icon: Cases,
  },
  {
    name: defineMessage({
      id: "sidebar.games.battles",
      message: "Case Battles",
    }),
    href: "/battles",
    icon: CaseBattles,
  },
  {
    name: defineMessage({ id: "sidebar.games.mines", message: "Mines" }),
    href: "/mines",
    icon: Mines,
  },
  {
    name: defineMessage({ id: "sidebar.games.upgrader", message: "Upgrader" }),
    href: "/upgrader",
    icon: Upgrader,
  },
];

const More: SidebarMenuItemType[] = [
  {
    name: defineMessage({
      id: "sidebar.more.affiliates",
      message: "Affiliates",
    }),
    href: "/affiliates",
    icon: Affiliates,
  },
  {
    name: defineMessage({ id: "sidebar.more.rewards", message: "Rewards" }),
    href: "/rewards",
    icon: Rewards,
  },
  {
    name: defineMessage({
      id: "sidebar.more.leaderboard",
      message: "Leaderboard",
    }),
    href: "/leaderboard",
    icon: Leaderboard,
  },
  {
    name: defineMessage({
      id: "sidebar.more.vault",
      message: "Vault",
    }),
    href: "?m=vault",
    icon: Vault,
  },
  {
    name: defineMessage({
      id: "sidebar.more.redeem_code",
      message: "Redeem Code",
    }),
    href: "?m=redeem_affiliate",
    icon: RedeemCode,
  },
  {
    name: defineMessage({ id: "sidebar.more.support", message: "Support" }),
    href: "?a=support",
    icon: SupportIcon,
    action: () => {
      const isCrispOpen = useAppStore.getState().supportOpen;

      useAppStore.setState((state) => ({
        ...state,
        supportOpen: !isCrispOpen,
      }));

      if (isCrispOpen) {
        Crisp.chat.hide();
      } else {
        Crisp.chat.show();
        Crisp.chat.open();
      }
    },
  },
];

export { Games, More };

