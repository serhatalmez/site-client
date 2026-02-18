const SkinColorToClass: Record<string, { glow: string }> = {
  GRAY: {
    glow: "bg-[#B0C4D8]",
  },
  LIGHT_BLUE: {
    glow: "bg-[#4BBCFE]",
  },
  BLUE: {
    glow: "bg-[#354CFF]",
  },
  PINK: {
    glow: "bg-[#B12FC1]",
  },
  RED: {
    glow: "bg-[#EB4C4B]",
  },
  GOLD: {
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
