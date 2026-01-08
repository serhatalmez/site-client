export interface SiteInfo {
  siteName: string;
  brandName: string;
  domain: string;
  url: string;
  supportEmail: string;
  companyName: string;
  companyAddress: string;
  tagline: string;
  description: string;
  disclaimer: string;
  ogImage: string;
}

export interface Fonts {
  primary: string;
  secondary: string;
}

export interface SidebarMenuItem {
  id: string;
  href: string;
  isGambling?: boolean;
  hasAction?: boolean;
}

export interface SidebarEvents {
  raffle?: {
    showRaffleCard: boolean;
    raffleIcon: string;
    raffleBackground: string;
    raffleRoute: string;
  }
}

export interface Sidebar {
  games: SidebarMenuItem[];
  platform: SidebarMenuItem[];
  events: SidebarEvents;
}

export interface Colors {
  yellow: string[];
  dark: string[];
  light: string[];
  red: string[];
  green: string[];
  purple: string[];
  primary: string;
  accent: string;
}

export interface Theme {
  name: string;
  homeRoute: string;
  siteInfo: SiteInfo;
  fonts: Fonts;
  eventMode: string;
  sidebarTheme: "themeA" | "themeB" | "themeC";
  disabledGames: string[];
  sidebar: Sidebar;
  colors: Colors;
  boxShadow: string;
  backgroundImage: string;
}

export interface Themes {
  siteA: Theme;
  siteB: Theme;
  [key: string]: Theme;
}
