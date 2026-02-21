import { defineMessage } from "@lingui/core/macro";
import { Crisp } from "crisp-sdk-web";

import Affiliates from "@/icons/affiliates.svg";
import CaseBattles from "@/icons/battles.svg";
import Cases from "@/icons/cases.svg";
import RedeemCode from "@/icons/coins_stack.svg";
import Dice from "@/icons/dice.svg";
import Marketplace from "@/icons/marketplace.svg";
import Mines from "@/icons/mines.svg";
import Rewards from "@/icons/rewards.svg";
import Spin from "@/icons/spin.svg";
import SupportIcon from "@/icons/support.svg";
import Trophy from "@/icons/trophy.svg";
import Upgrader from "@/icons/upgrader.svg";
import Vault from "@/icons/vault.svg";
import { settings } from "@/utils/settings";
import { useAppStore } from "../store";
import type { SidebarMenuItemType } from "../types/sidebar";
// Icon mapping
const iconMap: Record<string, any> = {
  homepage: Trophy,
  marketplace: Marketplace,
  dice: Dice,
  spin: Spin,
  cases: Cases,
  battles: CaseBattles,
  mines: Mines,
  upgrader: Upgrader,
  affiliates: Affiliates,
  rewards: Rewards,
  leaderboard: Trophy,
  vault: Vault,
  redeem_code: RedeemCode,
  support: SupportIcon,
};

// Label mapping
const labelMap: Record<string, any> = {
  homepage: defineMessage({ id: "sidebar.games.home", message: "Home" }),
  marketplace: defineMessage({
    id: "sidebar.games.marketplace",
    message: "Marketplace",
  }),
  dice: defineMessage({ id: "sidebar.games.dice", message: "Dice" }),
  spin: defineMessage({ id: "sidebar.games.spin", message: "Spin" }),
  cases: defineMessage({ id: "sidebar.games.cases", message: "Cases" }),
  battles: defineMessage({
    id: "sidebar.games.battles",
    message: "Case Battles",
  }),
  mines: defineMessage({ id: "sidebar.games.mines", message: "Mines" }),
  upgrader: defineMessage({
    id: "sidebar.games.upgrader",
    message: "Upgrader",
  }),
  affiliates: defineMessage({
    id: "sidebar.more.affiliates",
    message: "Affiliates",
  }),
  rewards: defineMessage({ id: "sidebar.more.rewards", message: "Rewards" }),
  leaderboard: defineMessage({
    id: "sidebar.more.leaderboard",
    message: "Leaderboard",
  }),
  vault: defineMessage({ id: "sidebar.more.vault", message: "Vault" }),
  redeem_code: defineMessage({
    id: "sidebar.more.redeem_code",
    message: "Redeem Code",
  }),
  support: defineMessage({ id: "sidebar.more.support", message: "Support" }),
};

// Description mapping for themeB
const descriptionMap: Record<string, any> = {
  homepage: defineMessage({
    id: "sidebar.games.home.desc",
    message: "Return to homepage",
  }),
  dice: defineMessage({
    id: "sidebar.games.dice.desc",
    message: "Try your luck",
  }),
  marketplace: defineMessage({
    id: "sidebar.games.marketplace.desc",
    message: "Buy and sell items",
  }),
  spin: defineMessage({
    id: "sidebar.games.spin.desc",
    message: "Spin to win skins",
  }),
  cases: defineMessage({
    id: "sidebar.games.cases.desc",
    message: "Open exciting cases",
  }),
  battles: defineMessage({
    id: "sidebar.games.battles.desc",
    message: "Battle other players",
  }),
  mines: defineMessage({
    id: "sidebar.games.mines.desc",
    message: "Test your luck",
  }),
  upgrader: defineMessage({
    id: "sidebar.games.upgrader.desc",
    message: "Upgrade your skins",
  }),
  affiliates: defineMessage({
    id: "sidebar.more.affiliates.desc",
    message: "Earn by referring",
  }),
  rewards: defineMessage({
    id: "sidebar.more.rewards.desc",
    message: "Claim free rewards",
  }),
  leaderboard: defineMessage({
    id: "sidebar.more.leaderboard.desc",
    message: "Top players",
  }),
  vault: defineMessage({
    id: "sidebar.more.vault.desc",
    message: "Store your items",
  }),
  redeem_code: defineMessage({
    id: "sidebar.more.redeem_code.desc",
    message: "Enter promo code",
  }),
  support: defineMessage({
    id: "sidebar.more.support.desc",
    message: "Get help",
  }),
};

// Get current theme's sidebar config
const getSidebarConfig = () => {
  const theme = settings.theme;
  return theme.sidebar;
};

// Build menu items from theme config
const buildMenuItems = (items: any[]): SidebarMenuItemType[] => {
  const theme = settings.theme;

  return items.map((item) => {
    const menuItem: SidebarMenuItemType = {
      name: labelMap[item.id],
      href: item.href,
      icon: iconMap[item.id],
    };

    // Add description for themeB
    if (theme.sidebarTheme === "themeB" && descriptionMap[item.id]) {
      menuItem.description = descriptionMap[item.id];
    }

    if (item.isGambling) {
      menuItem.isGambling = true;
    }

    if (item.needsAuth) {
      menuItem.needsAuth = true;
    }

    if (item.hasAction && item.id === "support") {
      menuItem.action = () => {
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
      };
    }

    return menuItem;
  });
};

// Export dynamic sidebar menus based on theme
export const getGames = (): SidebarMenuItemType[] => {
  const config = getSidebarConfig();
  return buildMenuItems(config.games);
};

export const getMore = (): SidebarMenuItemType[] => {
  const config = getSidebarConfig();
  return buildMenuItems(config.platform);
};

export const getSidebarEvents = () => {
  const config = getSidebarConfig();
  return config.events;
};

// Legacy exports for backward compatibility
export const Games = getGames();
export const More = getMore();
