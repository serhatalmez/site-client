const SkinColorToClass: Record<string, { background: string; glow: string }> = {
  GRAY: {
    background: "bg-dark-1 border-light-5",
    glow: "bg-[#B0C4D8]",
  },
  LIGHT_BLUE: {
    background: "bg-[#1C2328] border-[#1B3141]",
    glow: "bg-[#4BBCFE]",
  },
  BLUE: {
    background: "bg-[#1A1E3A] border-[#282F65]",
    glow: "bg-[#354CFF]",
  },
  PINK: {
    background: "bg-[#24152A] border-[#49185B]",
    glow: "bg-[#B12FC1]",
  },
  RED: {
    background: "bg-[#321317] border-[#4E2228]",
    glow: "bg-[#EB4C4B]",
  },
  GOLD: {
    background: "bg-[#281E0C] border-[#3A2B11]",
    glow: "bg-[#CAAC05]",
  },
};

const RouletteColorToImage: Record<string, string> = {
  RED: "/assets/spin_tiles/T.webp",
  BLACK: "/assets/spin_tiles/CT.webp",
  BAIT: "/assets/spin_tiles/T_Bait.webp",
  GOLD: "/assets/spin_tiles/Gold.webp",
};

const ItemTypeToClass: Record<string, string> = {
  COINS: "bg-yellow-4 border-[#E4A50C]/30",
  SKINS: "bg-[#1A1E3A] border-[#282F65]",
  MINES: "bg-green-4 border-[#71E42A]/20",
  BAIT: "bg-red-4 border-[#B14141]/30",
  BLACK: "bg-dark-1 border-light-5",
  RED: "bg-light-4 border-light-3",
  GOLD: "bg-yellow-4 border-[#E4A50C]/30",
};

const LIVE_QUERY_KEYS = {
  EVENTS: "EVENTS",
};

export {
  ItemTypeToClass,
  LIVE_QUERY_KEYS,
  RouletteColorToImage,
  SkinColorToClass,
};
