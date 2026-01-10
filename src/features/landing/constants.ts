const SkinColorToClass: Record<string, { background: string; glow: string }> = {
  GRAY: {
    background: "bg-themeC-3",
    glow: "bg-[#B0C4D8]",
  },
  LIGHT_BLUE: {
    background: "bg-themeC-3",
    glow: "bg-[#4BBCFE]",
  },
  BLUE: {
    background: "bg-themeC-3",
    glow: "bg-[#354CFF]",
  },
  PINK: {
    background: "bg-themeC-3",
    glow: "bg-[#B12FC1]",
  },
  RED: {
    background: "bg-themeC-3",
    glow: "bg-[#EB4C4B]",
  },
  GOLD: {
    background: "bg-themeC-3",
    glow: "bg-[#CAAC05]",
  },
};

const RouletteColorToImage: Record<string, string> = {
  RED: "/assets/spin_tiles/T.webp",
  BLACK: "/assets/spin_tiles/CT.webp",
  BAIT: "/assets/spin_tiles/T_Bait.webp",
  GOLD: "/assets/spin_tiles/Gold.webp",
};

const LIVE_QUERY_KEYS = {
  EVENTS: "EVENTS",
};

export { LIVE_QUERY_KEYS, RouletteColorToImage, SkinColorToClass };

