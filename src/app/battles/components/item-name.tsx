import { twMerge } from "tailwind-merge";

import type { PRICE_COLORS } from "@/utils/price-to-color";

// types.ts
type WearCondition =
  | "Factory New"
  | "Minimal Wear"
  | "Field-Tested"
  | "Well-Worn"
  | "Battle-Scarred";

interface WearMapping {
  full: WearCondition;
  short: string;
}

// constants.ts
const WEAR_CONDITIONS: Record<WearCondition, WearMapping> = {
  "Factory New": { full: "Factory New", short: "FN" },
  "Minimal Wear": { full: "Minimal Wear", short: "MW" },
  "Field-Tested": { full: "Field-Tested", short: "FT" },
  "Well-Worn": { full: "Well-Worn", short: "WW" },
  "Battle-Scarred": { full: "Battle-Scarred", short: "BS" },
} as const;

interface ItemNameProps {
  className?: string;
  useShortWear?: boolean;
  name: string;
  breakLine?: boolean;
  spinItem?: boolean;
  color?: string;
}

const COLOR_STYLES: Record<keyof typeof PRICE_COLORS, string> = {
  LIGHT_GRAY: "text-glow-[#BFBFBFCC]",
  GRAY: "text-glow-[#c9c9c9CC]",
  BLUE: "text-glow-[#4060FFCC]",
  PURPLE: "text-glow-[#8F0FFFCC]",
  ORANGE: "text-glow-[#FF730FCC]",
};

interface ItemComponents {
  isKnife: boolean;
  isStatTrak: boolean;
  isSouvenir: boolean;
  weaponName: string;
  skinName: string;
  wear?: WearCondition;
  isSticker?: boolean;
  tournamentInfo?: string;
}

const getWearShort = (wear: string): string => {
  const wearEntry = Object.values(WEAR_CONDITIONS).find((w) => w.full === wear);
  return wearEntry?.short || wear;
};

const extractComponents = (str: string): ItemComponents => {
  const components: ItemComponents = {
    isKnife: false,
    isStatTrak: false,
    isSouvenir: false,
    weaponName: "",
    skinName: "",
  };

  components.isStatTrak = str.includes("StatTrak™");
  components.isSouvenir = str.toLowerCase().includes("souvenir");
  components.isKnife = [
    "Knife",
    "Karambit",
    "Bayonet",
    "Daggers",
    "Butterfly",
  ].some((knife) => str.includes(knife));
  components.isSticker = str.startsWith("Sticker |");

  if (components.isSticker) {
    const tournamentMatch = str.match(/\|([^|]+)\|([^(]+)/);
    if (tournamentMatch) {
      components.tournamentInfo = tournamentMatch[2].trim();
    }
  }

  const parts = str.split("|").map((part) => part.trim());
  if (parts.length >= 2) {
    components.weaponName = parts[0]
      .replace("StatTrak™", "")
      .replace("Souvenir", "")
      .replace("★", "")
      .trim();

    const wearMatch = parts[1].match(/\((.*?)\)/);
    if (wearMatch) {
      components.wear = wearMatch[1] as WearCondition;
      components.skinName = parts[1].replace(`(${wearMatch[1]})`, "").trim();
    } else {
      components.skinName = parts[1];
    }
  }

  return components;
};

export const ItemName: React.FC<ItemNameProps> = ({
  name,
  color,
  breakLine,
  className,
  useShortWear,
  spinItem,
}) => {
  breakLine = breakLine || spinItem;

  const components = extractComponents(name);

  const displayWear = components.wear
    ? useShortWear
      ? getWearShort(components.wear)
      : components.wear
    : null;

  return (
    <div
      className={twMerge(
        "flex -space-y-1 font-normal",
        breakLine ? "flex-col" : "flex-row",
        spinItem && "flex-col-reverse items-center justify-center",
        className,
      )}
    >
      <div className="flex items-center gap-1 text-xs">
        {components.isKnife && <span className="text-[#FFD700]">★</span>}
        {components.isStatTrak && (
          <span className="text-[#CF6A32]">StatTrak™</span>
        )}
        {components.isSouvenir && (
          <span className="text-[#FFD700]">Souvenir</span>
        )}
        <span className={"text-white/60"}>{components.weaponName}</span>
      </div>

      {!breakLine && <span className="text-white/40">|</span>}
      <div
        className={twMerge(
          "flex -space-y-1",
          breakLine ? "flex-col" : "flex-row gap-1",
          spinItem && "items-center justify-center",
        )}
      >
        <span
          className={twMerge(
            "max-w-[180px] truncate text-lg text-white/80",
            color && COLOR_STYLES[color as keyof typeof PRICE_COLORS],
          )}
        >
          {components.skinName}{" "}
        </span>
        {!spinItem && !breakLine && (
          <>
            {components.wear && (
              <span className="text-xs text-white/40">{displayWear}</span>
            )}
            {components.isSticker && components.tournamentInfo && (
              <>
                {!breakLine && <span className="text-white/40">|</span>}

                <span className="text-white/60">
                  {components.tournamentInfo}
                </span>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};
