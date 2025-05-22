import { cn } from "@/lib/utils";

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
  isSticker?: boolean;
  tournamentInfo?: string;
  wear?: string;
}

const extractComponents = (str: string): ItemComponents => {
  const components: ItemComponents = {
    isKnife: false,
    isStatTrak: false,
    isSouvenir: false,
    weaponName: "",
    skinName: "",
    wear: "",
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
      components.skinName = parts[1].replace(`(${wearMatch[1]})`, "").trim();
      components.wear = wearMatch[1];
      // Convert full wear name to abbreviation (e.g., "Field-Tested" to "FT")
      components.wear = components.wear
        .split(/[\s-]+/)
        .map((word) => word.charAt(0))
        .join("");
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
  return (
    <div
      className={cn(
        "flex items-center size-auto",
        breakLine ? "flex-col gap-1" : "flex-row items-center",
        spinItem && "flex-col justify-center",
        className,
      )}
    >
      {displayWearContainer && (
        <div className="flex max-w-48 flex-row gap-1 truncate text-xs leading-none">
          {components.isStatTrak && (
            <div className="text-xs text-light-5">{"["}ST™</div>
          )}

          {components.wear && (
            <div className="text-xs text-light-5">
              {" "}
              {!components.isStatTrak && "["}
              {components.wear}
              {"]"}
            </div>
          )}

          {components.isKnife && (
            <div className="text-xs font-semibold text-light-5">★</div>
          )}

          <div className={cn("text-xs font-semibold text-light-5")}>
            {components.weaponName}
          </div>
        </div>
      )}

      <div className={cn("text-xs font-bold text-center text-light-1 mb-1")}>
        {components.skinName}
      </div>
    </div>
  );
};
