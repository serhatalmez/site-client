import { defineMessage } from "@lingui/core/macro";

import CaseBattles from "@/icons/battles.svg";
import Bluesky from "@/icons/bluesky.svg";
import Cases from "@/icons/cases.svg";
import Discord from "@/icons/discord.svg";
import Mines from "@/icons/mines.svg";
import Spin from "@/icons/spin.svg";
import Twitter from "@/icons/twitter.svg";
import Upgrader from "@/icons/upgrader.svg";

import type { FooterMenuItemType } from "../types/footer";

const Games: FooterMenuItemType[] = [
  {
    // name: <Trans id="footer.games.battles">Case Battles</Trans>,
    name: defineMessage({
      id: "footer.games.battles",
      message: "Case Battles",
    }),
    href: "/case-battles",
    icon: CaseBattles,
  },
  {
    name: defineMessage({ id: "footer.games.spin", message: "Spin" }),
    href: "/spin",
    icon: Spin,
  },
  {
    name: defineMessage({ id: "footer.games.cases", message: "Cases" }),
    href: "/cases",
    icon: Cases,
  },
  {
    name: defineMessage({ id: "footer.games.mines", message: "Mines" }),
    href: "/mines",
    icon: Mines,
  },
  {
    name: defineMessage({ id: "footer.games.upgrader", message: "Upgrader" }),
    href: "/upgrader",
    icon: Upgrader,
  },
];

const AboutUs: FooterMenuItemType[] = [
  {
    name: defineMessage({
      id: "footer.links.provablyFair",
      message: "Provably Fair",
    }),
    href: "/provably-fair",
  },
  {
    name: defineMessage({ id: "footer.links.tos", message: "TOS" }),
    href: "/tos",
  },
  {
    name: defineMessage({ id: "footer.links.faq", message: "FAQ" }),
    href: "/faq",
  },
];

const Links: FooterMenuItemType[] = [
  {
    name: defineMessage({
      id: "footer.links.affiliate",
      message: "Affiliates",
    }),
    href: "/affiliates",
  },
  {
    name: defineMessage({ id: "footer.links.rewards", message: "Rewards" }),
    href: "/rewards",
  },
  {
    name: defineMessage({ id: "footer.links.cashier", message: "Cashier" }),
    href: "?m=cashier",
    needsAuth: true,
  },
  {
    name: defineMessage({
      id: "footer.links.redeem_code",
      message: "Redeem Code",
    }),
    href: "?m=redeem_affiliate",
    needsAuth: true,
  },
  {
    name: defineMessage({
      id: "footer.links.leaderboard",
      message: "Leaderboard",
    }),
    href: "/leaderboard",
  },
  {
    name: defineMessage({ id: "footer.links.profile", message: "Profile" }),
    href: "/profile",
    needsAuth: true,
  },
];

const Community: FooterMenuItemType[] = [
  {
    name: defineMessage({
      id: "footer.community.twitter",
      message: "Twitter",
    }),
    href: "https://x.com/csgoldbet",
    external: true,
    icon: Twitter,
  },
  {
    name: defineMessage({ id: "footer.community.bluesky", message: "Bluesky" }),
    href: "https://bsky.app/profile/csgold.bsky.social",
    external: true,
    icon: Bluesky,
  },
  {
    name: defineMessage({ id: "footer.community.discord", message: "Discord" }),
    href: "https://discord.gg/Q654UnUqU7",
    external: true,
    icon: Discord,
  },
];

const FooterMenu = [
  {
    name: defineMessage({ id: "footer.games.title", message: "Games" }),
    items: Games,
  },

  {
    name: defineMessage({ id: "footer.platform.title", message: "Platform" }),
    items: Links,
  },
  {
    name: defineMessage({ id: "footer.aboutUs.title", message: "About Us" }),
    items: AboutUs,
  },
  {
    name: defineMessage({
      id: "footer.community.title",
      message: "Community",
    }),
    items: Community,
  },
];

const PaymentProviders = [
  "https://cdn.csgold.bet/assets/v2/cashier/providers-v.2.3/eth-provider.webp",
  "https://cdn.csgold.bet/assets/v2/cashier/providers-v.2.3/ltc-provider.webp",
  "https://cdn.csgold.bet/assets/v2/cashier/providers-v.2.3/btc-provider.webp",
  "https://cdn.csgold.bet/assets/v2/cashier/providers-v.2.3/sol.webp",
  "https://cdn.csgold.bet/assets/v2/cashier/providers-v.2.3/usdt-provider.webp",
  "https://cdn.csgold.bet/assets/v2/cashier/providers-v.2.3/usdc-provider.webp",
];

export { AboutUs, Community, FooterMenu, Games, Links, PaymentProviders };
