// Theme configuration for multi-site support
// This file defines color schemes for different sites

const themes = {
  siteA: {
    name: "Site A - Gold Theme",
    homeRoute: "landing",
    siteInfo: {
      siteName: "CSGOLD.gg",
      brandName: "CSGOLD",
      domain: "csgold.gg",
      url: "https://csgold.gg",
      supportEmail: "support@csgold.gg",
      companyName: "Opuline LTD",
      companyAddress: "Kalymnou 1, 6037, Larnaca, Cyprus",
      tagline: "The Fastest Growing CS2 (CS:GO) Unboxing Site",
      description:
        "CSGOLD.gg is the ultimate destination for CS2 case opening and spinning. Experience the thrill of opening cases and winning amazing skins.",
      disclaimer:
        "CSGOLD.gg is independent and not affiliated with, endorsed by, or connected to Counter-Strike, Valve LLC, Steam, or any of its subsidiaries or affiliates.",
      ogImage: "https://csgold.gg/og-image.png",
    },
    fonts: {
      primary: "euclid", // Euclid Circular A
      secondary: "bungee", // Bungee
    },
    eventMode: "xmas",
    sidebarTheme: "themeA",
    disabledGames: ["spin", "mines"],
    sidebar: {
      // Sidebar menu items configuration for siteA
      games: [
        { id: "spin", href: "/spin", isGambling: true },
        { id: "cases", href: "/cases" },
        { id: "battles", href: "/battles" },
        { id: "mines", href: "/mines" },
        { id: "upgrader", href: "/upgrader" },
      ],
      platform: [
        { id: "affiliates", href: "/affiliates" },
        { id: "rewards", href: "/rewards" },
        { id: "leaderboard", href: "/leaderboard" },
        { id: "vault", href: "?m=vault" },
        { id: "redeem_code", href: "?m=redeem_affiliate" },
        { id: "support", href: "?a=support", hasAction: true },
      ],
      // Event cards configuration
      events: {
        raffle: {
          raffleIcon:
            "https://cdn.csgold.bet/assets/v2/event/raffle_mafia.webp",
          raffleBackground:
            "https://cdn.csgold.bet/assets/v2/event/raffle_mafia_event_card.webp",
          raffleRoute: "/leaderboard?tab=raffle",
        },
      },
    },
    colors: {
      yellow: {
        1: "#FDD869",
        2: "#FFC91A",
        3: "#E4A50C",
        4: "#4A3D13",
      },
      dark: {
        1: "#202430",
        2: "#181A22",
        3: "#15171E",
        4: "#13141B",
        5: "#101117",
      },
      light: {
        1: "#FFFFFF",
        2: "#9DA6C0",
        3: "#707689",
        4: "#5A6071",
        5: "#313643",
      },
      red: {
        1: "#FF7676",
        2: "#FF4D4D",
        3: "#B14141",
        4: "#4A1E20",
      },
      green: {
        1: "#58F67B",
        2: "#71E42A",
        3: "#51D600",
        4: "#21482C",
      },
      purple: {
        1: "#6B39FF",
        2: "#9C7BFF",
      },
      site: {
        background: "#13141B",
      },
      header: {
        background: "#13141b",
        border: "#202430",
      },
      chat: {
        background: "#101117",
        userColor: "#FFFFFF",
        messageColor: "#9da6c0",
        messageBackground: "transparent",
      },
      primary: {
        DEFAULT: "#FFC91A", // Gold
        hover: "#E4A50C",
        light: "#FDD869",
      },
      accent: {
        DEFAULT: "#6B39FF", // Purple
        light: "#9C7BFF",
      },
    },
    boxShadow: {
      // PRIMARY BUTTON
      "buttons-primary-default":
        "0px 1px 0px 0px rgba(253, 216, 105, 1) inset, 0px 2px 0px 0px rgba(228, 165, 12, 1)",
      "buttons-primary-hover":
        "0px 1px 0px 0px rgba(253, 216, 105, 1) inset, 0px 2px 0px 0px rgba(218, 172, 62, 1)",
      "buttons-primary-active": "0px 1px 0px 0px rgba(253, 216, 105, 1) inset",
      // SWITCH PRIMARY
      "switch-primary":
        "0px 0px 6px 0px rgba(255, 201, 26, 0.40), 0px 1.2px 0px 0px #E4A50C, 0px 0.6px 0px 0px #FDD869 inset",
      // GOLD GLOW
      "gold-glow": "0px 0px 10px 0px rgba(255, 201, 26, 0.5)",
    },
    backgroundImage: {
      "gold-card": "linear-gradient(180deg, #FFC91A 0%, #FFC91A 100%)",
      "gold-stripe":
        "repeating-linear-gradient(-65deg, #F8D07C, #F8D07C 10px, #F5BE39 10px, #F5BE39 20px)",
      "gold-stripe-announcement":
        "repeating-linear-gradient(45deg, #F4B62010 0px, #0d0d0d 1px, #0d0d0d 5px)",
      "qr-secret":
        "linear-gradient(180deg, rgba(255, 201, 26, 0.15) 0%, rgba(17, 18, 24, 0.1) 100%)",
      "rain-popup-gold": "linear-gradient(0deg, #CB8A02 0%, #523C10 100%)",
      "battle-border-yellow":
        "linear-gradient(to right, #E4A50C 0%, transparent 10%, transparent 90%, #E4A50C 100%)",
    },
  },
  siteB: {
    name: "Site B - Red Theme",
    homeRoute: "marketplace",
    siteInfo: {
      siteName: "RUSTSILO.com",
      brandName: "RUSTSILO",
      domain: "rustsilo.com",
      url: "https://rustsilo.com",
      supportEmail: "support@rustsilo.com",
      companyName: "Opuline LTD",
      companyAddress: "Kalymnou 1, 6037, Larnaca, Cyprus",
      tagline: "The Hottest Rust Unboxing Experience",
      description:
        "RUSTSILO.com is the ultimate destination for rust case opening and spinning. Experience the thrill of opening cases and winning amazing skins.",
      disclaimer:
        "RUSTSILO.com is independent and not affiliated with, endorsed by, or connected to Rust, Facepunch Studios, Valve LLC, Steam, or any of its subsidiaries or affiliates.",
      ogImage: "https://rustsilo.com/og-image.png",
    },
    fonts: {
      primary: "euclid", // TODO: Hype 1800 will be added later
      secondary: "bungee", // Bungee
    },
    eventMode: "", // Only "xmas" or none
    sidebarTheme: "themeB",
    disabledGames: ["spin", "mines"],
    sidebar: {
      // Sidebar menu items configuration for siteB - Different order
      games: [
        // { id: "homepage", href: "/" },
        { id: "marketplace", href: "/marketplace" },
        { id: "cases", href: "/cases" },
        { id: "battles", href: "/battles" },
        { id: "upgrader", href: "/upgrader" },
      ],
      platform: [
        { id: "rewards", href: "/rewards" },
        { id: "affiliates", href: "/affiliates" },
        { id: "leaderboard", href: "/leaderboard" },
        { id: "vault", href: "?m=vault" },
        { id: "redeem_code", href: "?m=redeem_affiliate" },
        { id: "support", href: "?a=support", hasAction: true },
      ],
      // Event cards configuration
      events: {
        showRaffleCard: false,
      },
    },
    colors: {
      yellow: {
        1: "#FD8069",
        2: "#FF4D1A",
        3: "#E4320C",
        4: "#4A1913",
      },
      dark: {
        1: "#292b2f",
        2: "#1B1F25",
        3: "#15171E",
        4: "#0D1218",
        5: "#101117",
      },
      light: {
        1: "#FFFFFF",
        2: "#9DA6C0",
        3: "#707689",
        4: "#5A6071",
        5: "#313643",
      },
      red: {
        1: "#FF7676",
        2: "#FF4D4D",
        3: "#B14141",
        4: "#4A1E20",
      },
      green: {
        1: "#58F67B",
        2: "#71E42A",
        3: "#51D600",
        4: "#21482C",
      },
      purple: {
        1: "#FF4D1A",
        2: "#FD8069",
      },
      site: {
        background: "#0D1218",
      },
      header: {
        background: "#111318",
        border: "#202430",
      },
      chat: {
        background: "#111318",
        userColor: "#FFFFFF",
        messageColor: "#FFFFFF",
        messageBackground: "#1B1F25",
      },
      primary: {
        DEFAULT: "#FF4D1A", // Red
        hover: "#E4320C",
        light: "#FD8069",
      },
      accent: {
        DEFAULT: "#FF4D1A", // Red
        light: "#FD8069",
      },
    },
    boxShadow: {
      // PRIMARY BUTTON - Red theme
      "buttons-primary-default":
        "0px 1px 0px 0px rgba(253, 128, 105, 1) inset, 0px 2px 0px 0px rgba(228, 50, 12, 1)",
      "buttons-primary-hover":
        "0px 1px 0px 0px rgba(253, 128, 105, 1) inset, 0px 2px 0px 0px rgba(218, 72, 62, 1)",
      "buttons-primary-active": "0px 1px 0px 0px rgba(253, 128, 105, 1) inset",
      // SWITCH PRIMARY - Red theme
      "switch-primary":
        "0px 0px 6px 0px rgba(255, 77, 26, 0.40), 0px 1.2px 0px 0px #E4320C, 0px 0.6px 0px 0px #FD8069 inset",
      // RED GLOW
      "gold-glow": "0px 0px 10px 0px rgba(255, 77, 26, 0.5)",
    },
    backgroundImage: {
      "gold-card": "linear-gradient(180deg, #FF4D1A 0%, #FF4D1A 100%)",
      "gold-stripe":
        "repeating-linear-gradient(-65deg, #F88D7C, #F88D7C 10px, #F55039 10px, #F55039 20px)",
      "gold-stripe-announcement":
        "repeating-linear-gradient(45deg, #F4462010 0px, #0d0d0d 1px, #0d0d0d 5px)",
      "qr-secret":
        "linear-gradient(180deg, rgba(255, 77, 26, 0.15) 0%, rgba(17, 18, 24, 0.1) 100%)",
      "rain-popup-gold": "linear-gradient(0deg, #CB2102 0%, #522010 100%)",
      "battle-border-yellow":
        "linear-gradient(to right, #E4320C 0%, transparent 10%, transparent 90%, #E4320C 100%)",
    },
    borderRadius: {
      none: "0px",
      sm: "2px",
      DEFAULT: "2px",
      md: "2px",
      lg: "2px",
      xl: "2px",
      "2xl": "2px",
      "3xl": "2px",
      full: "9999px",
    },
  },
  siteC: {
    name: "Site C - Diamonds Theme",
    homeRoute: "landing",
    siteInfo: {
      siteName: "CSGODIAMONDS.com",
      brandName: "CSGODIAMONDS",
      domain: "csgodiamonds.com",
      url: "https://csgodiamonds.com",
      supportEmail: "support@csgodiamonds.com",
      companyName: "Opuline LTD",
      companyAddress: "Kalymnou 1, 6037, Larnaca, Cyprus",
      tagline: "The Hottest CS Unboxing Experience",
      description:
        "CSGODIAMONDS.com is the ultimate destination for cs case opening and spinning. Experience the thrill of opening cases and winning amazing skins.",
      disclaimer:
        "CSGODIAMONDS.com is independent and not affiliated with, endorsed by, or connected to Rust, Facepunch Studios, Valve LLC, Steam, or any of its subsidiaries or affiliates.",
      ogImage: "https://csgodiamonds.com/og-image.png",
    },
    fonts: {
      primary: "euclid", // TODO: Hype 1800 will be added later
      secondary: "bungee", // Bungee
    },
    eventMode: "", // Only "xmas" or none
    sidebarTheme: "themeC",
    disabledGames: [],
    sidebar: {
      // Sidebar menu items configuration for siteB - Different order
      games: [
        // { id: "homepage", href: "/" },
        { id: "dice", href: "/dice" },
        { id: "spin", href: "/spin" },
        { id: "cases", href: "/cases" },
        { id: "battles", href: "/battles" },
        { id: "upgrader", href: "/upgrader" },
        { id: "mines", href: "/mines" },
      ],
      platform: [
        { id: "rewards", href: "/rewards" },
        { id: "affiliates", href: "/affiliates" },
        { id: "leaderboard", href: "/leaderboard" },
        { id: "vault", href: "?m=vault" },
        { id: "redeem_code", href: "?m=redeem_affiliate" },
        { id: "support", href: "?a=support", hasAction: true },
      ],
      // Event cards configuration
      events: {
        showRaffleCard: false,
      },
    },
    colors: {
      yellow: {
        1: "#FDD869",
        2: "#FFC91A",
        3: "#E4A50C",
        4: "#4A3D13",
      },
      dark: {
        1: "#202430",
        2: "#181A22",
        3: "#15171E",
        4: "#13141B",
        5: "#101117",
      },
      light: {
        1: "#FFFFFF",
        2: "#9DA6C0",
        3: "#707689",
        4: "#5A6071",
        5: "#313643",
      },
      red: {
        1: "#FF7676",
        2: "#FF4D4D",
        3: "#B14141",
        4: "#4A1E20",
      },
      green: {
        1: "#58F67B",
        2: "#71E42A",
        3: "#51D600",
        4: "#21482C",
        5: "#00FF6A",
      },
      purple: {
        1: "#6B39FF",
        2: "#9C7BFF",
      },
      site: {
        background: "#14171a",
      },
      header: {
        background: "#14171a",
        border: "#33353C",
      },
      chat: {
        background: "#101315",
        userColor: "#FFFFFF",
        messageColor: "#929EB7",
        messageBackground: "transparent",
      },
      primary: {
        DEFAULT: "#FFF", // Red
        hover: "#E6E6E6",
        light: "#B9B9B9",
      },
      accent: {
        DEFAULT: "#fff", // Red
        light: "#B9B9B9",
      },
      themeC: {
        1: "#BACEFF", // icon color & light text
        2: "#929EB7",
        3: "#242b32", // sidebar color
        4: "#1a1f24", // card backgrounds
        5: "#383C44", // placeholder text
        6: "#313B45", // sidebar color hover state
      },
    },
    boxShadow: {
      // PRIMARY BUTTON
      "buttons-primary-default":
        "0px 1px 0px 0px rgba(253, 216, 105, 1) inset, 0px 2px 0px 0px rgba(228, 165, 12, 1)",
      "buttons-primary-hover":
        "0px 1px 0px 0px rgba(253, 216, 105, 1) inset, 0px 2px 0px 0px rgba(218, 172, 62, 1)",
      "buttons-primary-active": "0px 1px 0px 0px rgba(253, 216, 105, 1) inset",
      // SWITCH PRIMARY
      "switch-primary":
        "0px 0px 6px 0px rgba(255, 201, 26, 0.40), 0px 1.2px 0px 0px #E4A50C, 0px 0.6px 0px 0px #FDD869 inset",
      // GOLD GLOW
      "gold-glow": "0px 0px 10px 0px rgba(255, 201, 26, 0.5)",
    },
    backgroundImage: {
      "gold-card": "linear-gradient(180deg, #FFC91A 0%, #FFC91A 100%)",
      "gold-stripe":
        "repeating-linear-gradient(-65deg, #F8D07C, #F8D07C 10px, #F5BE39 10px, #F5BE39 20px)",
      "gold-stripe-announcement":
        "repeating-linear-gradient(45deg, #F4B62010 0px, #0d0d0d 1px, #0d0d0d 5px)",
      "qr-secret":
        "linear-gradient(180deg, rgba(255, 201, 26, 0.15) 0%, rgba(17, 18, 24, 0.1) 100%)",
      "rain-popup-gold": "linear-gradient(0deg, #CB8A02 0%, #523C10 100%)",
      "battle-border-yellow":
        "linear-gradient(to right, #E4A50C 0%, transparent 10%, transparent 90%, #E4A50C 100%)",
    },
  },
};

// Get theme based on environment variable
const getTheme = () => {
  const themeName = process.env.NEXT_PUBLIC_SITE_THEME || "siteA";
  return themes[themeName] || themes.siteA;
};

// Get site configuration info only
const getSiteConfig = () => {
  const theme = getTheme();
  return theme.siteInfo;
};

module.exports = {
  themes,
  getTheme,
  getSiteConfig,
};
