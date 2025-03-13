import { twMerge } from "tailwind-merge";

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
  name: string;
  breakLine?: boolean;
  spinItem?: boolean;
  color?: string;
  displayWearContainer?: boolean;
}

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
  spinItem,
  displayWearContainer = true,
}) => {
  breakLine = breakLine || spinItem;

  const components = extractComponents(name);

  const displayWear = components.wear
    ? getWearShort(components.wear)
    : components.wear;

  return (
    <div
      className={twMerge(
        "flex space-y-1 items-center",
        breakLine ? "flex-col" : "flex-row",
        spinItem && "flex-col-reverse justify-center",
        className,
      )}
    >
      {displayWearContainer && components.wear && (
        <span className="text-xs leading-none truncate max-w-48">
          {components.wear && (
            <span
              className={twMerge(
                "font-medium opacity-80 text-white",
                spinItem && "text-white",
              )}
            >
              {"["}
              {displayWear}
              {"]"}{" "}
            </span>
          )}
          <span
            className={twMerge("text-foreground", spinItem && "text-white")}
          >
            {components.weaponName}
          </span>
        </span>
      )}

      <div
        className={twMerge(
          "flex text-sm",
          breakLine ? "flex-col" : "flex-row gap-3",
          spinItem && "items-center justify-center",
        )}
      >
        <span
          className={twMerge(
            " text-balance max-md:max-w-16 font-medium  text-center text-white max-w-48 max-md:text-xs ",
          )}
        >
          {components.skinName}
        </span>
      </div>
    </div>
  );
};
