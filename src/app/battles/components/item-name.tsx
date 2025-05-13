import { cn } from "@/lib/utils";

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
  "Factory New": { full: "Factory New", short: "[FN] " },
  "Minimal Wear": { full: "Minimal Wear", short: "[MW] " },
  "Field-Tested": { full: "Field-Tested", short: "[FT] " },
  "Well-Worn": { full: "Well-Worn", short: "[WW] " },
  "Battle-Scarred": { full: "Battle-Scarred", short: "[BS] " },
} as const;

interface ItemNameProps {
  className?: string;
  name: string;
  breakLine?: boolean;
  spinItem?: boolean;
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

const getWearShort = (wear: string): string | null => {
  const wearEntry = WEAR_CONDITIONS[wear as WearCondition];
  return wearEntry?.short || null;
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

  breakLine,
  className,
  spinItem,
  displayWearContainer = true,
}) => {
  breakLine = breakLine || spinItem;

  const components = extractComponents(name);

  const displayWear = components.wear ? getWearShort(components.wear) : "";

  return (
    <div
      className={cn(
        "flex items-center size-auto",
        breakLine ? "flex-col space-y-[2px]" : "flex-row items-center",
        spinItem && "flex-col justify-center",
        className,
      )}
    >
      {displayWearContainer && (
        <div className="flex max-w-48 flex-row gap-1 truncate text-xs leading-none">
          <div className={cn("font-xs text-light-2")}>{displayWear}</div>

          <div className={cn("font-xs text-foreground")}>
            {components.weaponName}
          </div>
        </div>
      )}

      <div className={cn("text-xs text-center text-white  -mt-1")}>
        {components.skinName}
      </div>
    </div>
  );
};
